import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const objectsHandler = new Hono()
  .post(
    '/objects/:object_type/batch/upsert',
    describeRoute({
      description:
        '<Note title="Enterprise access only">Custom objects are only available to Enterprise plans.\nThis feature is in beta. These are subject to change.</Note>\nPerforms bulk create or update (upsert) operations for object records in a single asynchronous request. This endpoint is optimized for high-volume data imports and synchronization scenarios.\n\n**How Upsert Works:**\n- **Create**: Omit `identifiers`, or provide only `ext_id` (if it doesn\'t already exist). A new record is created with a Brevo-generated `id`.\n- **Update**: Provide `id` (Brevo internal ID) or an `ext_id` that already exists. The matching record is updated with the new attribute values.\n- **Important:** `id` is for **updates only**. Providing an `id` that does not belong to an existing record will fail during async processing (the HTTP response will still be 202, but the record will be rejected in the background). To create a new record with a stable external reference, use `ext_id` instead.\n\n**Request Structure:**\nEach object record in the `records` array can include:\n- `identifiers`: Either `id` (internal Brevo ID) or `ext_id` (your external system ID) — required for updates. **Note:** use `id` (singular), not `ids`.\n- `attributes`: Key-value pairs where each key is the attribute **key** (e.g., `company_name`), not the attribute label (e.g., "Company Name").\n- `associations`: Controls linking and unlinking of associated records (optional). Each entry specifies:\n    - `object_type`: The type of the associated object\n    - `action`: `link` (default) to create the association, or `unlink` to remove it\n    - `records`: The associated records to link or unlink (each identified by `ext_id` or `id`)\n    - **Unlink is idempotent** — unlinking a non-existing association is a no-op (no error returned)\n    - `link` and `unlink` actions can be submitted for the same `object_type` in a single record entry\n    - Both associated records must already exist before a link can be created\n\n> **Common mistake:** Passing the attribute **label** (the display name you see in the UI) instead of the attribute **key** will cause the attribute to be silently ignored and the record may not be created as expected.\n\n**Asynchronous Processing:**\n- Returns immediately with a `processId` (HTTP 202 Accepted)\n- Use the processId to track status via the Get process API\n\n**API and Schema Limitations:**\n- Max 1000 object records per request\n- Max request body size: 1 MB\n- Max 500 attributes per object record (matches the schema limit of 500 attributes per object)\n- Unknown attribute keys are silently ignored (no error, no attribute creation)\n- Max 10 association records per associated object-type in each record of the request. If you need more, send multiple requests.\n\n**Important Behaviors:**\n- The object schema must be created before upserting records\n- Unknown attribute keys are silently ignored (no error, no creation)\n- Both associated object records must already exist before creating a link association\n- Unlink operations are idempotent: attempting to unlink a non-existing association returns success\n- `link` and `unlink` actions can be submitted for the same `object_type` in a single record entry\n- Contact objects cannot be created via this endpoint\n- For `category` and `multiple_category` attributes, pass the option **key** as the value (not the option label or option ID).\n- The `id` identifier (internal Brevo ID) can only be used for **updating** existing records. To create new records, either omit identifiers (Brevo auto-generates an ID) or provide an `ext_id`.\n\n**Errors:**\n- Make sure both object records exist before associating them, else the API will return an error.\n- This route does not create objects. The object where the object records are upserted by this API must be created already else the API will return an error "invalid object type".',
      operationId: 'upsertrecords',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Batch object records are being processed'] }),
                    ),
                    processId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Unique Id for the batch process used to track the status of the batch. **How to use this processId:**   Refer to the [Get process status API](https://developers.brevo.com/reference/get-process) to check the execution status of this batch using the returned `processId`.',
                      ),
                      v.metadata({ examples: [21] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Batch request accepted for processing of upsert object records.',
        },
        '400': {
          description:
            'Bad request (e.g., invalid organization ID, invalid object_type, records cannot be empty or more than 1000)',
        },
        '403': {
          description:
            'Custom objects are not available on this account, or upsert of Brevo standard object records is not supported via this endpoint.',
        },
        '404': { description: 'Object not found for the provided organization or object type' },
        '500': { description: 'Internal server error' },
      },
      summary: 'Create/Update object records in bulk',
      tags: ['Custom Objects'],
    }),
    validator(
      'param',
      v.object({ object_type: v.pipe(v.string(), v.metadata({ examples: ['vehicle'] })) }),
    ),
    validator(
      'json',
      v.object({
        records: v.pipe(
          v.pipe(
            v.array(
              v.union([
                v.partial(
                  v.object({
                    associations: v.pipe(
                      v.pipe(
                        v.array(
                          v.object({
                            object_type: v.pipe(
                              v.string(),
                              v.description('Type of the associated object'),
                              v.metadata({ examples: ['garage'] }),
                            ),
                            action: v.optional(
                              v.pipe(
                                v.picklist(['link', 'unlink']),
                                v.description(
                                  'Action to perform on the association. - `link`: Create association between records (default if not provided) - `unlink`: Remove association between records. Idempotent — unlinking a non-existing association is a no-op success.\n',
                                ),
                                v.metadata({ examples: ['link'] }),
                              ),
                            ),
                            records: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    identifiers: v.pipe(
                                      v.partial(
                                        v.object({
                                          ext_id: v.pipe(
                                            v.string(),
                                            v.description(
                                              'External ID of the associated record in your system.',
                                            ),
                                            v.metadata({ examples: ['9ab4c8d2ef'] }),
                                          ),
                                          id: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Internal ID of the associated object record generated by Brevo.',
                                            ),
                                            v.metadata({ examples: [435435] }),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Identifiers for the associated object record. Provide either `ext_id` or `id`.',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.minLength(1),
                              v.maxLength(100),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(10),
                      ),
                      v.description(
                        'List of associations for the object record. Maximum 20 total entries allowed, with a maximum of 10 link actions and 10 unlink actions. Each entry specifies an object_type and an action (link or unlink). Unlink is idempotent — removing a non-existing association does not return an error. Both associated records must already exist before creating a link.\n',
                      ),
                    ),
                    attributes: v.pipe(
                      v.object({}),
                      v.description(
                        'Key-value pairs of attribute data for the object record. Each key must be the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be accepted — unknown keys are silently ignored. Minimum 1 attribute is required.\n\nFor `category` or `multiple_category` attributes, set the value to the option **key** (not the option label or option ID). You can find available option keys in the `options` array returned by the GET attributes endpoint, or in the frontend under each attribute\'s settings.\n\nFor example, use the option key "hybrid" not the label "Hybrid" — using the label will be silently ignored.\n\nFor `multiple_choice` type, pass an **array of option keys** (not display labels). For example, if options have keys `"sunroof"` and `"leather_seats"`, pass `["sunroof", "leather_seats"]`.\n',
                      ),
                      v.metadata({
                        examples: [
                          {
                            text_attribute: 'Metallic gray sedan',
                            number_attribute: 18500,
                            boolean_attribute: true,
                            date_attribute: '2023-10-17T07:54:25.242Z',
                            category_attribute: 'sedan',
                            user_attribute: 'user@example.com',
                            multiple_choice_attribute: ['sunroof', 'leather_seats'],
                            multiple_category_attribute: ['safety', 'comfort'],
                          },
                        ],
                      }),
                    ),
                    identifiers: v.pipe(
                      v.partial(
                        v.object({
                          ext_id: v.pipe(
                            v.string(),
                            v.description(
                              'ext_id is ID of record in the external system that client wants to store in the object system.',
                            ),
                          ),
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Internal ID of the object record generated by Brevo'),
                            v.metadata({ examples: [16789] }),
                          ),
                        }),
                      ),
                      v.description(
                        "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID — can only be used for **updating** existing records, not for creation.\nNOTE:\n- This is an optional field. If no identifier is provided, Brevo auto-generates an internal ID that you can use for future operations.\n- If both `ext_id` and `id` are provided, `id` takes precedence and the operation is treated as an update. It is recommended to provide only one identifier per record.\n",
                      ),
                      v.metadata({ examples: [{ ext_id: '507f1f77bc' }] }),
                    ),
                  }),
                ),
              ]),
            ),
            v.minLength(1),
            v.maxLength(1000),
          ),
          v.description(
            'List of object records to be upsert. Each record can have attributes, identifiers, and associations.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/:object_type/records',
    describeRoute({
      description:
        '<Note title="Enterprise access only">Custom objects are only available to Enterprise plans.\nThis feature is in beta. These are subject to change.</Note>\nThis API retrieves a list of object records along with their associated records and provides the total count of records for the specified object. **Note**: Contact as object type is not supported in this endpoint.',
      operationId: 'getrecords',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Total number of object records for an object type.'),
                      v.metadata({ examples: [350] }),
                    ),
                    records: v.array(
                      v.partial(
                        v.object({
                          associations: v.pipe(
                            v.array(
                              v.union([
                                v.partial(
                                  v.object({
                                    object_type: v.pipe(
                                      v.string(),
                                      v.description('Type of the associated object'),
                                      v.metadata({ examples: ['garage'] }),
                                    ),
                                    records: v.array(
                                      v.union([
                                        v.partial(
                                          v.object({
                                            identifiers: v.pipe(
                                              v.partial(
                                                v.object({
                                                  id: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Internal ID of the object record generated by Brevo',
                                                    ),
                                                    v.metadata({ examples: [12345] }),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Identifiers attached with the associated object record.',
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.partial(
                                          v.object({
                                            identifiers: v.pipe(
                                              v.partial(
                                                v.object({
                                                  id: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Internal ID of the object record generated by Brevo',
                                                    ),
                                                    v.metadata({ examples: [45678] }),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Identifiers attached with the associated object record.',
                                              ),
                                            ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                  }),
                                ),
                                v.partial(
                                  v.object({
                                    object_type: v.pipe(
                                      v.string(),
                                      v.description('Type of the associated object'),
                                      v.metadata({ examples: ['insurance'] }),
                                    ),
                                    records: v.array(
                                      v.union([
                                        v.partial(
                                          v.object({
                                            identifiers: v.pipe(
                                              v.partial(
                                                v.object({
                                                  id: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Internal ID of the insurance object record generated by Brevo',
                                                    ),
                                                    v.metadata({ examples: [98765] }),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Identifiers attached with the associated object record. Only includes the internal ID.',
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.partial(
                                          v.object({
                                            identifiers: v.pipe(
                                              v.partial(
                                                v.object({
                                                  id: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Internal ID of the insurance object record generated by Brevo',
                                                    ),
                                                    v.metadata({ examples: [87654] }),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'Identifiers attached with the associated object record. Only includes the internal ID.',
                                              ),
                                            ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                  }),
                                ),
                              ]),
                            ),
                            v.description(
                              'List of associations for the object record. If association query param is true it will return 5 associated records per association.',
                            ),
                          ),
                          attributes: v.pipe(
                            v.object({}),
                            v.description(
                              'Key-value pairs of attribute data for the object record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type"). Only attributes that already exist in the object schema will be present.\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\n',
                            ),
                            v.metadata({
                              examples: [
                                {
                                  make: 'Toyota',
                                  model: 'Corolla',
                                  color: 'Black',
                                  year: 2020,
                                  engine_type: 'hybrid',
                                },
                              ],
                            }),
                          ),
                          createdAt: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('Timestamp when the object record was created'),
                            v.metadata({ examples: ['2025-07-22T10:20:30Z'] }),
                          ),
                          identifiers: v.pipe(
                            v.partial(
                              v.object({
                                ext_id: v.pipe(
                                  v.string(),
                                  v.description('External ID of the record in your system.'),
                                  v.metadata({ examples: ['507f1f77bc'] }),
                                ),
                                id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Internal ID of the object record generated by Brevo.',
                                  ),
                                  v.metadata({ examples: [16789] }),
                                ),
                              }),
                            ),
                            v.description(
                              "Identifiers for the object record. Supports `id` (singular, not `ids`) or `ext_id`.\n- `ext_id`: Your external system's identifier for this record.\n- `id`: Internal Brevo record ID.\n",
                            ),
                          ),
                          updatedAt: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('Timestamp when the object record was last updated'),
                            v.metadata({ examples: ['2025-07-22T10:20:30Z'] }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'A list of object records for an object type. If association param is set true it will return 5 associated records per association for an object type.',
        },
        '400': {
          description: 'Bad request (e.g., invalid object_type, invalid page number provided)',
        },
        '403': { description: 'Custom objects are not available on this account.' },
        '424': { description: 'primary attribute not found' },
        '500': { description: 'Internal server error' },
      },
      summary: 'Get the list of object records and total records count for an object.',
      tags: ['Custom Objects'],
    }),
    validator(
      'param',
      v.object({ object_type: v.pipe(v.string(), v.metadata({ examples: ['vehicle'] })) }),
    ),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(1000n),
        ),
        page_num: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        association: v.optional(v.picklist(['true', 'false'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/:object_type/batch/delete',
    describeRoute({
      operationId: 'batchDeleteObjectRecords',
      summary: 'Delete multiple object records (up to 1000) asynchronously',
      description:
        'Use this endpoint to delete multiple object records of the same object-type in one request.\nThe request is accepted and processed asynchronously. You can track the status of the deletion process using the returned **processId**.\n**Limitations:** - Each request can contain up to **1000** object record identifiers - Either `ids` or `ext_ids` must be provided, but **not both** in the same request - Deletion of Brevo standard object records is not supported via this endpoint - If more records must be deleted, send multiple batch requests\n',
      responses: {
        '202': {
          description: 'Batch request accepted for deletion - process started',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    processId: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Identifier for batch process tracking'),
                      v.metadata({ examples: [21] }),
                    ),
                    message: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Batch object records are being processed for deletion'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Invalid request (e.g., invalid object_type, invalid request body, both ids and ext_ids provided, or exceeds 1000 identifiers limit)',
        },
        '403': {
          description:
            'Deletion of Brevo standard object records is not supported via this endpoint',
        },
        '500': { description: 'Internal server error' },
      },
      tags: ['Custom Objects'],
    }),
    validator(
      'param',
      v.object({ object_type: v.pipe(v.string(), v.metadata({ examples: ['vehicle'] })) }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          identifiers: v.pipe(
            v.union([
              v.object({
                ids: v.pipe(
                  v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(1000)),
                  v.description('List of object record IDs'),
                  v.metadata({ examples: [[101, 102, 103]] }),
                ),
              }),
              v.object({
                ext_ids: v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(1000)),
                  v.description('List of external record identifiers'),
                  v.metadata({ examples: [['ext-001', 'ext-002']] }),
                ),
              }),
            ]),
            v.description(
              'Either `ids` or `ext_ids` must be provided, but not both in the same request.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/:object_type/associated-records',
    describeRoute({
      description:
        '<Note title="Enterprise access only">Custom objects are only available to Enterprise plans.\nThis feature is in beta. These are subject to change.</Note>\nReturns the records associated with a single source record. Associations of every type are returned together in one paginated list, ordered by association creation time with the most recently created association first.\n\n**Identifying the source record**\nProvide exactly one of `id`, `ext_id`, `email` or `sms`. Passing none of them, or more than one, returns `400`. `email` and `sms` are only accepted when `object_type` is `contact`; using either with any other object type returns `400`.\n\n**Object types**\nUse the object type exactly as it is defined in your account, for example `vehicle` for a custom object of that name, or `contact` for contacts. An object type that does not exist in your account returns `400`.\n\n**Filtering by associated object type**\nUse `type` to restrict the response to one or more associated object types, for example `?type=contact&type=garage`. Up to 5 types can be requested per call; more returns `400`. When `type` is omitted, associations of every type are returned.\n\n**Pagination**\nResults are returned 20 per page. The page size is fixed and cannot be changed. Increase `offset` by 20 to walk through the pages until `has_more` is `false`. An `offset` beyond the last record returns an empty `items` array with `has_more` set to `false`.\n\n**Working with contacts**\n- `contact` is supported both as the source `object_type` and as an associated object type.\n- An `id`, `ext_id`, `email` or `sms` that matches no contact returns `404`.\n- If several contacts share the same `ext_id`, `email` or `sms`, identify the contact by `id` to be sure of which one is used.\n- Contacts returned in `items` carry all of the contact\'s attributes, with attribute keys in lowercase — `email`, `first_name`, `last_name`, `sms`, `ext_id`, and any other contact attribute lowercased.\n- For contacts, `ext_id`, `created_at` and `updated_at` are not returned on `object`. A contact\'s external ID is available as `attributes.ext_id` when it is set.',
      operationId: 'getAssociatedRecords',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    has_more: v.pipe(
                      v.boolean(),
                      v.description(
                        '`true` when at least one more associated record exists after this page.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    items: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            object: v.pipe(
                              v.partial(
                                v.object({
                                  attributes: v.pipe(
                                    v.object({}),
                                    v.description(
                                      'Key-value pairs of attribute data for the associated record. Each key is the attribute **key** (e.g., `company_name`, `engine_type`), not the attribute label (e.g., "Company Name", "Engine Type").\nFor `category` or `multiple_category` attributes, the value is the option **key** (not the option label or option ID).\nFor contacts, attribute keys are returned in lowercase, for example `email`, `first_name`, `last_name`, `sms` and `ext_id`.\n',
                                    ),
                                    v.metadata({
                                      examples: [{ name: 'Downtown Motors', city: 'Paris' }],
                                    }),
                                  ),
                                  created_at: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      'Timestamp when the associated record was created. Not returned for contacts.',
                                    ),
                                    v.metadata({ examples: ['2026-07-22T10:20:30Z'] }),
                                  ),
                                  ext_id: v.pipe(
                                    v.string(),
                                    v.description(
                                      'External ID of the associated record in your system. Not returned for contacts, whose external ID is available as `attributes.ext_id`.',
                                    ),
                                    v.metadata({ examples: ['f7e8d9c0ba'] }),
                                  ),
                                  id: v.pipe(
                                    v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    v.description(
                                      'Internal ID of the associated record generated by Brevo.',
                                    ),
                                    v.metadata({ examples: [12345] }),
                                  ),
                                  updated_at: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      'Timestamp when the associated record was last updated. Not returned for contacts.',
                                    ),
                                    v.metadata({ examples: ['2026-07-22T10:20:30Z'] }),
                                  ),
                                }),
                              ),
                              v.description(
                                'The associated record. `ext_id`, `attributes`, `created_at` and `updated_at` are omitted when they are not available for the record.',
                              ),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description('Object type of the associated record.'),
                              v.metadata({ examples: ['garage'] }),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Associated records for this page, up to 20 per page. Fewer when the last page is reached, empty when the source record has no matching associations.',
                      ),
                    ),
                    offset: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('The offset that was requested.'),
                      v.metadata({ examples: [0] }),
                    ),
                  }),
                ),
              ),
              examples: {
                mixed_first_page: {
                  summary: 'First page mixing a custom object record and a contact',
                  value: {
                    items: [
                      {
                        type: 'garage',
                        object: {
                          id: 12345,
                          ext_id: 'f7e8d9c0ba',
                          attributes: { name: 'Downtown Motors', city: 'Paris' },
                          created_at: '2026-07-22T10:20:30Z',
                          updated_at: '2026-07-22T10:20:30Z',
                        },
                      },
                      {
                        type: 'contact',
                        object: {
                          id: 402,
                          attributes: {
                            email: 'jane.doe@example.com',
                            first_name: 'Jane',
                            last_name: 'Doe',
                            ext_id: 'crm-4471',
                          },
                        },
                      },
                    ],
                    offset: 0,
                    has_more: true,
                  },
                },
              },
            },
          },
          description: 'A page of records associated with the source record.',
        },
        '400': {
          description:
            'Bad request. Returned when none or several of `id`, `ext_id`, `email` and `sms` are provided, when `email` or `sms` is used with an `object_type` other than `contact`, when `id` or `offset` is not a valid value, when more than 5 values are passed to `type`, or when `object_type` or a `type` value is not an object type defined in the account.',
        },
        '404': {
          description:
            'No record matches the provided `id`, `ext_id`, `email` or `sms` for this object type.',
        },
        '500': { description: 'Internal server error' },
      },
      summary: 'Get the records associated with an object record',
      tags: ['Custom Objects'],
    }),
    validator(
      'param',
      v.object({ object_type: v.pipe(v.string(), v.metadata({ examples: ['vehicle'] })) }),
    ),
    validator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
            v.metadata({ examples: [16789] }),
          ),
        ),
        ext_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['507f1f77bc'] }))),
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['jane.doe@example.com'] }))),
        sms: v.optional(v.pipe(v.string(), v.metadata({ examples: ['33612345678'] }))),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(5),
          ),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            '0',
          ),
          v.metadata({ examples: [0] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
