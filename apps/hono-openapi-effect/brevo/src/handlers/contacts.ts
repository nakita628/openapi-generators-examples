import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorModelSchema,
  GetContactDetailsSchema,
  GetContactsSchema,
  ContactErrorModelSchema,
  GetFolderSchema,
  CreateUpdateFolderSchema,
  GetListSchema,
  GetCampaignStatsSchema,
  PostContactInfoSchema,
  ConsentGroupSchema,
  ConsentGroupsListResponseSchema,
  CreateConsentGroupRequestSchema,
  UpdateConsentGroupRequestSchema,
  ErrorModelResponse,
  CreateModelResponse,
  CreatedProcessIdResponse,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      operationId: 'getContacts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    contacts: [
                      {
                        attributes: {
                          ACTION_CODE: '17HH98CH',
                          ADDRESS: '1 5th avenue',
                          CITY: 'New-York',
                          CIV: 'MS',
                          DOB: '1986-05-02',
                          FIRST_NAME: 'Meg',
                          IDENTIFICATION: '1-3RHQ-259',
                          LAST_NAME: 'Brennon',
                          SMS: '33058407250',
                          ZIP_CODE: '44300',
                        },
                        createdAt: '2017-05-01T17:05:03Z',
                        email: 'contact1@example.com',
                        emailBlacklisted: true,
                        id: 247,
                        listIds: [43, 58],
                        modifiedAt: '2017-05-01T17:05:03Z',
                        smsBlacklisted: true,
                        whatsappBlacklisted: false,
                      },
                      {
                        attributes: {
                          ACTION_CODE: '17HU765',
                          ADDRESS: '5 Flower Street',
                          CITY: 'Seattle',
                          CIV: 'MS',
                          DOB: '1980-09-11',
                          FIRST_NAME: 'Sophia',
                          IDENTIFICATION: '1-78JS-432',
                          LAST_NAME: 'Press',
                          SMS: '33058407248',
                          ZIP_CODE: '44119',
                        },
                        createdAt: '2017-05-01T17:05:03Z',
                        email: '33058407248@mailin-sms.com',
                        emailBlacklisted: true,
                        whatsappBlacklisted: false,
                        id: 245,
                        listIds: [43, 61, 58],
                        modifiedAt: '2017-05-01T17:05:03Z',
                        smsBlacklisted: false,
                      },
                    ],
                    count: 3,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetContactsSchema)),
            },
          },
          description: 'All contacts listed',
        },
        '400': ErrorModelResponse,
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Get all the contacts',
      description:
        'Retrieve all contacts from your Brevo account with support for pagination, filtering, and sorting. Results default to 50 contacts per page (maximum 1000) sorted in descending order of creation, and can be filtered by modification date, creation date, contact IDs (up to 20), list IDs, segment ID, or contact attributes using the equals operator. Note that either listIds or segmentId can be passed but not both simultaneously.',
      tags: ['Contacts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(1000n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ).check(Schema.isMaxLength(20)),
              ),
            ),
          ),
          segmentId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          ),
          listIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nCreates new contacts on Brevo. Contacts can be created by passing either - <br><br> 1. email address of the contact (email_id),  <br> 2. phone number of the contact (to be passed as "SMS" field in "attributes" along with proper country code), For example- {"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"} <br> 3. ext_id <br>',
      operationId: 'createContact',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 21 } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'ID of the contact when a new contact is created',
                          jsonSchemaExamples: [122],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Contact created',
        },
        '204': { content: {}, description: 'Contact updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
        '425': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactErrorModelSchema)),
            },
          },
          description: 'Too Early',
        },
      },
      summary: 'Create a contact',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Number,
                Schema.String,
                Schema.Boolean,
                Schema.Array(Schema.String),
              ]),
            ).annotate({
              description:
                'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
              jsonSchemaExamples: [
                { COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' },
              ],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
              jsonSchemaExamples: ['elly@example.com'],
            }),
          ),
          emailBlacklisted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
              jsonSchemaExamples: [false],
            }),
          ),
          ext_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Pass your own Id to create a contact.',
              jsonSchemaExamples: ['externalId'],
            }),
          ),
          listIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'Id of the list to add the contact to',
                  jsonSchemaExamples: [36],
                }),
            ).annotate({ description: 'Ids of the lists to add the contact to' }),
          ),
          smsBlacklisted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
              jsonSchemaExamples: [false],
            }),
          ),
          smtpBlacklistSender: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
            }),
          ),
          updateEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Facilitate to update the existing contact in the same request (updateEnabled = true)',
            jsonSchemaExamples: [false],
          }),
          forceMerge: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
            jsonSchemaExamples: [true],
          }),
          getId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'When true, the response returns the `id` of the surviving contact after merge.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/attributes',
    describeRoute({
      operationId: 'getAttributes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    attributes: [
                      { category: 'normal', name: 'LASTNAME', type: 'text' },
                      { category: 'normal', name: 'FIRSTNAME', type: 'text' },
                      { category: 'normal', name: 'DOB', type: 'date' },
                      {
                        category: 'category',
                        enumeration: [
                          { label: 'Men', value: 1, valueStr: '1' },
                          { label: 'Women', value: 2, valueStr: '2' },
                          { label: 'Kid', value: 3, valueStr: '3' },
                        ],
                        name: 'GENDER',
                        type: 'text',
                      },
                      {
                        category: 'category',
                        enumeration: [
                          { label: 'English', value: 0, valueStr: 'en' },
                          { label: 'French', value: 0, valueStr: 'fr' },
                        ],
                        name: 'LANGUAGE',
                        type: 'text',
                      },
                      { category: 'normal', name: 'BDO', type: 'user' },
                      {
                        category: 'normal',
                        multiCategoryOptions: ['USA', 'India', 'France'],
                        name: 'COUNTRY',
                        type: 'multiple-choice',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.Array(
                      Schema.Struct({
                        calculatedValue: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Calculated value formula',
                            jsonSchemaExamples: ['COUNT[ORDER_ID,ORDER_DATE,==,NOW(-1)]'],
                          }),
                        ),
                        category: Schema.Literals([
                          'normal',
                          'transactional',
                          'category',
                          'calculated',
                          'global',
                        ]).annotate({
                          description: 'Category of the attribute',
                          jsonSchemaExamples: ['category'],
                        }),
                        enumeration: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              label: Schema.String.annotate({
                                description: 'Label of the "category" type attribute',
                                jsonSchemaExamples: ['Women'],
                              }),
                              value: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description:
                                    'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                                  jsonSchemaExamples: [1],
                                }),
                              valueStr: Schema.String.annotate({
                                description:
                                  'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
                                jsonSchemaExamples: ['1'],
                              }),
                            }),
                          ).annotate({
                            description: 'Parameter only available for "category" type attributes.',
                          }),
                        ),
                        multiCategoryOptions: Schema.optionalKey(
                          Schema.Array(
                            Schema.String.annotate({
                              description: 'Options of the "multiple-choice" type attribute',
                              jsonSchemaExamples: ['USA'],
                            }),
                          ).annotate({
                            description:
                              'Parameter only available for "multiple-choice" type attributes.',
                          }),
                        ),
                        name: Schema.String.annotate({
                          description: 'Name of the attribute',
                          jsonSchemaExamples: ['LASTNAME'],
                        }),
                        type: Schema.optionalKey(
                          Schema.Literals([
                            'text',
                            'date',
                            'float',
                            'id',
                            'boolean',
                            'multiple-choice',
                            'user',
                          ]).annotate({
                            description: 'Type of the attribute',
                            jsonSchemaExamples: ['text'],
                          }),
                        ),
                      }),
                    ).annotate({
                      description: 'Listing of available contact attributes in your account',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Attributes listed',
        },
        '400': ErrorModelResponse,
      },
      summary: 'List all attributes',
      description:
        'Retrieve all contact attributes defined in your Brevo account, grouped by category (normal, transactional, category, calculated, global). Each attribute includes its name, type, and category, along with enumeration values for category-type attributes and options for multiple-choice-type attributes.',
      tags: ['Contacts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/attributes/:attributeCategory/:attributeName',
    describeRoute({
      operationId: 'updateAttribute',
      responses: {
        '204': { content: {}, description: 'Attribute updated' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Update contact attribute',
      description:
        'Update an existing contact attribute identified by its category and name. For category-type attributes, you can update the enumeration values; for calculated or global attributes, update the computed value formula; and for normal multiple-choice attributes, update the multicategory options. None of the category or multicategory option values can exceed 200 characters.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeCategory: Schema.Literals(['category', 'calculated', 'global', 'normal']),
          attributeName: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enumeration: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                label: Schema.String.annotate({
                  description: 'Label of the value',
                  jsonSchemaExamples: ['Men'],
                }),
                value: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Id of the value',
                  jsonSchemaExamples: [1],
                }),
              }),
            ).annotate({
              description:
                'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
            }),
          ),
          multiCategoryOptions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
              jsonSchemaExamples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/attributes/:attributeCategory/:attributeName',
    describeRoute({
      operationId: 'createAttribute',
      responses: {
        '201': { content: {}, description: 'Attribute created' },
        '400': ErrorModelResponse,
      },
      summary: 'Create contact attribute',
      description:
        'Create a new contact attribute under the specified category and name. The required body properties depend on the category: use "type" for normal, transactional, or category attributes; use "value" for calculated or global attributes; use "enumeration" for category attributes; and use "multiCategoryOptions" for normal multiple-choice attributes. None of the category or multicategory option values can exceed 200 characters.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeCategory: Schema.Literals([
            'normal',
            'transactional',
            'category',
            'calculated',
            'global',
          ]),
          attributeName: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enumeration: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                label: Schema.String.annotate({
                  description: 'Label of the value',
                  jsonSchemaExamples: ['Women'],
                }),
                value: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Id of the value',
                  jsonSchemaExamples: [1],
                }),
              }),
            ).annotate({
              description:
                'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
            }),
          ),
          isRecurring: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
              jsonSchemaExamples: [true],
            }),
          ),
          multiCategoryOptions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'text',
              'date',
              'float',
              'boolean',
              'id',
              'category',
              'multiple-choice',
              'user',
            ]).annotate({
              description:
                "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
              jsonSchemaExamples: ['text'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
              jsonSchemaExamples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/attributes/:attributeCategory/:attributeName',
    describeRoute({
      operationId: 'deleteAttribute',
      responses: {
        '204': { content: {}, description: 'Attribute deleted' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Delete an attribute',
      description:
        'Permanently delete an existing contact attribute by its category and name. The attribute must exist in the specified category (normal, transactional, category, calculated, or global), otherwise a 404 error is returned.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeCategory: Schema.Literals([
            'normal',
            'transactional',
            'category',
            'calculated',
            'global',
          ]),
          attributeName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/attributes/:attributeType/:multipleChoiceAttribute/:multipleChoiceAttributeOption',
    describeRoute({
      operationId: 'deleteMultiAttributeOptions',
      responses: {
        '204': { description: 'Multiple-Choice Attribute Option Deleted Successfully.' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Delete a multiple-choice attribute option',
      description:
        'Delete a specific option from an existing multiple-choice contact attribute. The attribute type must be "multiple-choice", and both the attribute name and the option to delete must already exist in your account.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeType: Schema.Literal('multiple-choice'),
          multipleChoiceAttribute: Schema.String,
          multipleChoiceAttributeOption: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/batch',
    describeRoute({
      operationId: 'updateBatchContacts',
      responses: {
        '204': { content: {}, description: 'All contacts updated' },
        '400': ErrorModelResponse,
      },
      summary: 'Update multiple contacts',
      description:
        'Update multiple contacts in a single API call by passing an array of contact objects. Each contact in the array must be identified by one of: email, id, or sms (only one identifier per contact). You can update attributes, blacklist status, list memberships, ext_id, and transactional email forbidden senders for each contact in the batch.',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contacts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attributes: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
                    description:
                      'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
                    jsonSchemaExamples: [
                      { EMAIL: 'newemail@domain.com', FNAME: 'Ellie', LNAME: 'Roger' },
                    ],
                  }),
                ),
                email: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description:
                      'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                    jsonSchemaExamples: ['elly@example.com'],
                  }),
                ),
                emailBlacklisted: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
                    jsonSchemaExamples: [false],
                  }),
                ),
                ext_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Pass your own Id to update ext_id of a contact.',
                    jsonSchemaExamples: ['UpdateExternalId'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({
                      description:
                        'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                      jsonSchemaExamples: [31],
                    }),
                ),
                listIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description: 'Id of the list to add the contact to',
                        jsonSchemaExamples: [65],
                      }),
                  ).annotate({ description: 'Ids of the lists to add the contact to' }),
                ),
                sms: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                    jsonSchemaExamples: ['+91xxxxxxxxxx'],
                  }),
                ),
                smsBlacklisted: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
                    jsonSchemaExamples: [true],
                  }),
                ),
                smtpBlacklistSender: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ),
                  ).annotate({
                    description:
                      'transactional email forbidden sender for contact. Use only for email Contact',
                  }),
                ),
                unlinkListIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description: 'Id of the list to remove the contact from',
                        jsonSchemaExamples: [36],
                      }),
                  ).annotate({ description: 'Ids of the lists to remove the contact from' }),
                ),
              }),
            ).annotate({ description: 'List of contacts to be updated' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/doubleOptinConfirmation',
    describeRoute({
      description:
        '<Note title="How to use attributes param?">attributes param in this endpoint is an object containing key-value pairs where values can be either a string, integer, array, or boolean. You can create key-value pairs with these four datatypes. When a value is an array, it should be an array of strings.</Note>',
      operationId: 'createDoiContact',
      responses: {
        '201': { content: {}, description: 'DOI Contact created' },
        '204': { content: {}, description: 'DOI Contact updated' },
        '400': ErrorModelResponse,
      },
      summary: 'Create Contact via DOI (Double-Opt-In) Flow',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Number,
                Schema.String,
                Schema.Boolean,
                Schema.Array(Schema.String),
              ]),
            ).annotate({
              description:
                "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
              jsonSchemaExamples: [
                { COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' },
              ],
            }),
          ),
          contactPixelTrackingConsent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
              jsonSchemaExamples: [true],
            }),
          ),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description:
              'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
            jsonSchemaExamples: ['elly@example.com'],
          }),
          excludeListIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'Id of the list', jsonSchemaExamples: [36] }),
            ).annotate({
              description: 'Lists under user account where contact should not be added',
            }),
          ),
          includeListIds: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Id of the list', jsonSchemaExamples: [36] }),
          ).annotate({ description: 'Lists under user account where contact should be added' }),
          redirectionUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({
            description:
              'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
            jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
          }),
          templateId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Id of the Double opt-in (DOI) template',
              jsonSchemaExamples: [2],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/export',
    describeRoute({
      description:
        'It returns the background process ID which on completion calls the notify URL that you have set in the input. File will be available in csv.\n\nWhen no contact matches the filter, no export process is created: the endpoint answers `200` with an empty object instead of `202` with a processId. A recurring export should treat that as "nothing to do" rather than as a failure, and must not assume a processId is always present.',
      operationId: 'requestContactExport',
      responses: {
        '202': CreatedProcessIdResponse,
        '400': ErrorModelResponse,
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Export contacts',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customContactFilter: Schema.Struct({
            actionForContacts: Schema.optionalKey(
              Schema.Literals([
                'allContacts',
                'subscribed',
                'unsubscribed',
                'unsubscribedPerList',
              ]).annotate({
                description:
                  '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
              }),
            ),
            actionForEmailCampaigns: Schema.optionalKey(
              Schema.Literals([
                'openers',
                'nonOpeners',
                'clickers',
                'nonClickers',
                'unsubscribed',
                'hardBounces',
                'softBounces',
              ]).annotate({
                description:
                  '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
              }),
            ),
            actionForSmsCampaigns: Schema.optionalKey(
              Schema.Literals(['hardBounces', 'softBounces', 'unsubscribed']).annotate({
                description:
                  '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
              }),
            ),
            createdSince: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
                jsonSchemaExamples: ['2026-10-01T00:00:00.000Z'],
              }),
            ),
            emailCampaignId: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
                  jsonSchemaExamples: [12],
                }),
            ),
            listId: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                  jsonSchemaExamples: [2],
                }),
            ),
            modifiedSince: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
                jsonSchemaExamples: ['2026-10-01T00:00:00.000Z'],
              }),
            ),
            segmentId: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                  jsonSchemaExamples: [2],
                }),
            ),
            smsCampaignId: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
                  jsonSchemaExamples: [12],
                }),
            ),
          }).annotate({ description: 'Set the filter for the contacts to be exported.\n' }),
          disableNotification: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'To avoid generating the email notification upon contact export, pass **true**',
            jsonSchemaExamples: [false],
          }),
          exportAttributes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['NAME'] })).annotate({
              description:
                "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
            }),
          ),
          exportMandatoryAttributes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
            jsonSchemaExamples: [false],
          }),
          exportMetadata: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['_listIds'] })).annotate({
              description:
                'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
            }),
          ),
          exportDateInUTC: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
            jsonSchemaExamples: [true],
          }),
          exportSubscriptionStatus: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['email_marketing'] }),
            ).annotate({
              description:
                'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
            }),
          ),
          notifyUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
              jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/folders',
    describeRoute({
      description:
        "<Note>Ongoing changes for this endpoint\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes.\nThe default value for the attributes will be 0.\nThe uniqueSubscribers field is deprecated</Note>",
      operationId: 'getFolders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 2,
                    folders: [
                      {
                        id: 42,
                        name: 'Ninja_Form',
                        totalBlacklisted: 98,
                        totalSubscribers: 4567,
                        uniqueSubscribers: 4665,
                      },
                      {
                        id: 29,
                        name: 'Prestashop',
                        totalBlacklisted: 10,
                        totalSubscribers: 6543,
                        uniqueSubscribers: 6553,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of folders available in your account',
                          jsonSchemaExamples: [10],
                        }),
                    ),
                    folders: Schema.optionalKey(Schema.Array(GetFolderSchema)),
                  }),
                ),
              ),
            },
          },
          description: 'Folders informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all folders',
      tags: ['Contacts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(50n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/folders',
    describeRoute({
      operationId: 'createFolder',
      responses: { '201': CreateModelResponse, '400': ErrorModelResponse },
      summary: 'Create a folder',
      description:
        'Create a new folder to organize your contact lists. Folders serve as containers for grouping related lists together. The folder name is required and must be provided in the request body.',
      tags: ['Contacts'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateUpdateFolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/folders/:folderId',
    describeRoute({
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      operationId: 'getFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 1,
                    name: 'Client_Folder',
                    totalBlacklisted: 987,
                    totalSubscribers: 16778,
                    uniqueSubscribers: 17765,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetFolderSchema)),
            },
          },
          description: 'Folder details',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Folder ID not found',
        },
      },
      summary: "Returns a folder's details",
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/folders/:folderId',
    describeRoute({
      operationId: 'updateFolder',
      responses: {
        '204': { content: {}, description: 'Folder updated' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Folder ID not found',
        },
      },
      summary: 'Update a folder',
      description:
        'Update the name of an existing folder identified by its ID. The new folder name must be provided in the request body. Returns a 404 error if the folder ID does not exist.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateUpdateFolderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/folders/:folderId',
    describeRoute({
      operationId: 'deleteFolder',
      responses: {
        '204': { content: {}, description: 'Folder deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Folder ID not found',
        },
      },
      summary: 'Delete a folder (and all its lists)',
      description:
        'Permanently delete a folder identified by its ID. Deleting a folder will also delete all the contact lists contained within it. This action cannot be undone.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/folders/:folderId/lists',
    describeRoute({
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      operationId: 'getFolderLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 3,
                    lists: [
                      {
                        id: 46,
                        name: 'Reactiv',
                        totalBlacklisted: 0,
                        totalSubscribers: 7655,
                        uniqueSubscribers: 7655,
                      },
                      {
                        id: 41,
                        name: 'NY_Area',
                        totalBlacklisted: 23,
                        totalSubscribers: 3654,
                        uniqueSubscribers: 3677,
                      },
                      {
                        id: 22,
                        name: 'VIP_Customer',
                        totalBlacklisted: 72,
                        totalSubscribers: 8753,
                        uniqueSubscribers: 8826,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of lists in the folder',
                          jsonSchemaExamples: [6],
                        }),
                    ),
                    lists: Schema.optionalKey(Schema.Array(GetListSchema)),
                  }),
                ),
              ),
            },
          },
          description: "Folder's Lists details",
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Folder ID not found',
        },
      },
      summary: 'Get lists in a folder',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(50n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/import',
    describeRoute({
      description:
        "It returns the background process ID which on completion calls the notify URL that you have set in the input. **Note**: - Any contact attribute that doesn't exist in your account will be ignored at import end.\n",
      operationId: 'importContacts',
      responses: { '202': CreatedProcessIdResponse, '400': ErrorModelResponse },
      summary: 'Import contacts',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disableNotification: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'To disable email notification', jsonSchemaExamples: [false] }),
          emailBlacklist: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'To blacklist all the contacts for email',
            jsonSchemaExamples: [false],
          }),
          emptyContactsAttributes: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
            jsonSchemaExamples: [true],
          }),
          fileBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
              jsonSchemaExamples: [
                'NAME;SURNAME;EMAIL\nSmith;John;john.smith@example.com\nRoger;Ellie;ellie36@example.com',
              ],
            }),
          ),
          fileUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
              jsonSchemaExamples: ['https://importfile.domain.com'],
            }),
          ),
          jsonBody: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attributes: Schema.optionalKey(
                  Schema.Unknown.annotate({ description: 'List of attributes to be imported' }),
                ),
                email: Schema.optionalKey(Schema.String),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    attributes: {
                      BIRTHDAY: '11/02/1989',
                      COUNTRY: 'DE',
                      FNAME: 'Dicky',
                      LANDLINE_NUMBER: '33689965433',
                      LNAME: 'Noemi',
                      PREFERED_COLOR: 'BLACK',
                      SMS: '33689965433',
                      WHATSAPP: '33689965433',
                    },
                    email: 'ndicky0@ocn.ne.jp',
                  },
                ],
              }),
            ).annotate({
              description:
                '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
            }),
          ),
          listIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'List Id in which the contacts shall be imported',
                  jsonSchemaExamples: [76],
                }),
            ).annotate({
              description:
                '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
            }),
          ),
          consentGroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ description: 'Consent group Id', jsonSchemaExamples: [1] }),
            ).annotate({
              description:
                '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
            }),
          ),
          newList: Schema.optionalKey(
            Schema.Struct({
              folderId: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
                    jsonSchemaExamples: [2],
                  }),
              ),
              listName: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
                  jsonSchemaExamples: ['ContactImport - 2017-05'],
                }),
              ),
            }).annotate({
              description:
                'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
            }),
          ),
          notifyUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
              jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
            }),
          ),
          smsBlacklist: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'To blacklist all the contacts for sms',
            jsonSchemaExamples: [false],
          }),
          updateExistingContacts: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'To facilitate the choice to update the existing contacts',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/lists',
    describeRoute({
      description:
        "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
      operationId: 'getLists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 2,
                    lists: [
                      {
                        folderId: 1,
                        id: 53,
                        name: 'Spanish_Speakers',
                        totalBlacklisted: 65,
                        totalSubscribers: 5432,
                        uniqueSubscribers: 5497,
                      },
                      {
                        folderId: 2,
                        id: 50,
                        name: 'Other',
                        totalBlacklisted: 765,
                        totalSubscribers: 10976,
                        uniqueSubscribers: 11741,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of lists in your account',
                          jsonSchemaExamples: [150],
                        }),
                    ),
                    lists: Schema.optionalKey(
                      Schema.Array(
                        (() => {
                          const M0 = GetListSchema
                          const M1 = Schema.Struct({
                            folderId: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'ID of the folder',
                                jsonSchemaExamples: [2],
                              }),
                          })
                          const isAll = (
                            input: unknown,
                          ): input is typeof M0.Type & typeof M1.Type =>
                            Schema.is(M0)(input) && Schema.is(M1)(input)
                          return Schema.Unknown.pipe(
                            Schema.decodeTo(Schema.declare(isAll), {
                              decode: SchemaGetter.transformEffect((input) =>
                                Effect.all([
                                  Schema.decodeUnknownEffect(M0)(input),
                                  Schema.decodeUnknownEffect(M1)(input),
                                ]).pipe(
                                  Effect.mapError((error) => error.issue),
                                  Effect.flatMap((values) => {
                                    const merged = values.every(
                                      (value) =>
                                        typeof value === 'object' &&
                                        value !== null &&
                                        !Array.isArray(value),
                                    )
                                      ? Object.assign({}, ...values)
                                      : values[0]
                                    return isAll(merged)
                                      ? Effect.succeed(merged)
                                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                                  }),
                                ),
                              ),
                              encode: SchemaGetter.passthrough({ strict: false }),
                            }),
                          )
                        })(),
                      ).annotate({
                        description: 'Listing of all the lists available in your account',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Lists informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all the lists',
      tags: ['Contacts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(50n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/lists',
    describeRoute({
      operationId: 'createList',
      responses: { '201': CreateModelResponse, '400': ErrorModelResponse },
      summary: 'Create a list',
      description:
        'Create a new contact list inside a specified folder. Both the list name and the parent folder ID are required. The newly created list will be empty and ready to receive contacts via the add contacts endpoint.',
      tags: ['Contacts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'Id of the parent folder in which this list is to be created',
              jsonSchemaExamples: [2],
            }),
          name: Schema.String.annotate({
            description: 'Name of the list',
            jsonSchemaExamples: ['Magento Customer - ES'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/lists/:listId',
    describeRoute({
      operationId: 'getList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    campaignStats: [
                      {
                        campaignId: 15,
                        stats: {
                          clickers: 789,
                          complaints: 0,
                          deferred: 0,
                          delivered: 6632,
                          hardBounces: 4,
                          sent: 6645,
                          softBounces: 34,
                          uniqueClicks: 701,
                          uniqueViews: 3442,
                          unsubscriptions: 4,
                          viewed: 4322,
                        },
                      },
                      {
                        campaignId: 45,
                        stats: {
                          clickers: 788,
                          complaints: 1,
                          deferred: 0,
                          delivered: 4078,
                          hardBounces: 2,
                          sent: 4334,
                          softBounces: 18,
                          uniqueClicks: 654,
                          uniqueViews: 987,
                          unsubscriptions: 4,
                          viewed: 1555,
                        },
                      },
                    ],
                    createdAt: '2016-02-26T11:56:08Z',
                    dynamicList: false,
                    endDate: '2024-04-10T00:00:00Z',
                    folderId: 1,
                    id: 12,
                    name: 'Newsletter_Weekly',
                    startDate: '2023-10-10T00:00:00Z',
                    totalBlacklisted: 63,
                    totalSubscribers: 6533,
                    uniqueSubscribers: 6596,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = GetListSchema
                    const M1 = Schema.Struct({
                      campaignStats: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            campaignId: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'ID of the campaign',
                                jsonSchemaExamples: [143],
                              }),
                            stats: GetCampaignStatsSchema,
                          }),
                        ),
                      ),
                      createdAt: Schema.String.annotate({
                        description:
                          'Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                        jsonSchemaExamples: ['2017-03-13T17:05:09Z'],
                      }),
                      dynamicList: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                      folderId: Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'ID of the folder', jsonSchemaExamples: [2] }),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
          description: 'List informations',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'List ID not found',
        },
      },
      summary: "Get a list's details",
      description:
        'Retrieve the details of a specific contact list by its ID, including its name, folder ID, creation date, subscriber counts, and campaign statistics. You can optionally filter campaign statistics by providing startDate and endDate parameters (both must be used together in YYYY-MM-DD format).',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/lists/:listId',
    describeRoute({
      operationId: 'updateList',
      responses: {
        '204': { content: {}, description: 'List updated' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'List ID not found',
        },
      },
      summary: 'Update a list',
      description:
        'Update an existing contact list identified by its ID. You can update the list name, move it to a different folder by providing a new folderId, or both. Only one of the two parameters (name, folderId) needs to be provided per request.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
                jsonSchemaExamples: [2],
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
              jsonSchemaExamples: ['Magento Customer - ES'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/lists/:listId',
    describeRoute({
      operationId: 'deleteList',
      responses: {
        '204': { content: {}, description: 'List deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'List ID not found',
        },
      },
      summary: 'Delete a list',
      description:
        'Permanently delete a contact list identified by its ID. The contacts in the list are not deleted; they are only removed from this list. Returns a 404 error if the list ID does not exist.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/lists/:listId/contacts',
    describeRoute({
      operationId: 'getContactsFromList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    contacts: [
                      {
                        attributes: {
                          DOB: '2010-12-31',
                          FIRSTNAME: 'Alex',
                          GENDER: 'Kid',
                          LASTNAME: 'Pain',
                        },
                        createdAt: '2017-05-12T12:30:00Z',
                        email: 'alex.pain@example.com',
                        emailBlacklisted: false,
                        id: 45,
                        listIds: [12, 9, 20],
                        listUnsubscribed: [1, 2],
                        modifiedAt: '2017-05-12T12:30:00Z',
                        smsBlacklisted: true,
                      },
                      {
                        attributes: {
                          DOB: '1986-06-21',
                          FIRSTNAME: 'John',
                          GENDER: 'Men',
                          LASTNAME: 'Smith',
                        },
                        createdAt: '2017-05-12T12:30:00Z',
                        email: 'john.smith@example.com',
                        emailBlacklisted: true,
                        id: 32,
                        listIds: [12],
                        listUnsubscribed: [1],
                        modifiedAt: '2017-05-12T12:30:00Z',
                        smsBlacklisted: false,
                      },
                      {
                        attributes: {
                          DOB: '1988-11-02',
                          FIRSTNAME: 'Helen',
                          GENDER: 'Women',
                          LASTNAME: 'Rose',
                          SMS: '3375599887766',
                        },
                        createdAt: '2017-05-12T12:30:00Z',
                        email: 'helen.rose@example.com',
                        emailBlacklisted: true,
                        id: 65,
                        listIds: [12, 9, 20],
                        listUnsubscribed: [1],
                        modifiedAt: '2017-05-12T12:30:00Z',
                        smsBlacklisted: false,
                      },
                    ],
                    count: 17655,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GetContactsSchema)),
            },
          },
          description: 'Contact informations',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'List ID not found',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Get contacts in a list',
      description:
        'Retrieve all contacts belonging to a specific list, identified by its list ID. Results are paginated with a default of 50 contacts per page (maximum 500) and sorted in descending order of creation. You can optionally filter contacts by their modification date using the modifiedSince parameter.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modifiedSince: Schema.optionalKey(Schema.String),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
            Schema.isLessThanOrEqualToBigInt(500n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/lists/:listId/contacts/add',
    describeRoute({
      operationId: 'addContactToList',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                emailsArray: {
                  summary: 'Response example when emails array is passed',
                  value: {
                    failure: ['david@example.com'],
                    success: ['jeff32@example.com', 'jim56@example.com'],
                  },
                },
                extIdsArray: {
                  summary: 'Response example when extIds array is passed',
                  value: { failure: ['ext345'], success: ['ext123'] },
                },
                idsArray: {
                  summary: 'Response example when ids array is passed',
                  value: { failure: [5], success: [1, 2] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PostContactInfoSchema)),
            },
          },
          description:
            'All contacts have been added successfully to the list with details of failed ones',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'List ID not found',
        },
      },
      summary: 'Add existing contacts to a list',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email to add to a list',
                  jsonSchemaExamples: ['john.smith@contact.com'],
                }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(150))
                .annotate({
                  description:
                    'Emails to add to a list. You can pass a **maximum of 150 emails** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
                }),
            ),
          }),
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'ID to add to a list', jsonSchemaExamples: [10] }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(150))
                .annotate({
                  description:
                    'IDs to add to a list. You can pass a **maximum of 150 IDs** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
                }),
            ),
          }),
          Schema.Struct({
            extIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'EXT_ID to add to a list',
                  jsonSchemaExamples: ['ext132'],
                }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(150))
                .annotate({
                  description:
                    'EXT_ID attributes to add to a list. You can pass a **maximum of 150 EXT_ID attributes** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
                }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/lists/:listId/contacts/remove',
    describeRoute({
      operationId: 'removeContactFromList',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                allTrue: {
                  summary: "Response example when 'all' is passed as true",
                  value: { processId: 5, total: 23 },
                },
                emailsArray: {
                  summary: 'Response example when emails array is passed',
                  value: {
                    failure: ['david@example.com'],
                    success: ['jeff32@example.com', 'jim56@example.com'],
                  },
                },
                extIdsArray: {
                  summary: 'Response example when extIds array is passed',
                  value: { failure: ['ext345'], success: ['ext123'] },
                },
                idsArray: {
                  summary: 'Response example when ids array is passed',
                  value: { failure: [5], success: [1, 2] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(PostContactInfoSchema)),
            },
          },
          description:
            'All contacts have been removed successfully from the list with details of failed ones',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'List ID not found',
        },
      },
      summary: 'Delete a contact from a list',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          listId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            emails: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email to remove from a list',
                  jsonSchemaExamples: ['john.smith@contact.com'],
                }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(150))
                .annotate({
                  description:
                    "**Required if 'all' is false and 'ids', 'extIds' are empty.** Emails to remove from a list. You can pass a **maximum of 150 emails** for removal in one request.\n",
                }),
            ),
          }),
          Schema.Struct({
            ids: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'ID to remove from a list', jsonSchemaExamples: [10] }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(150))
                .annotate({
                  description:
                    "**Required if 'all' is false and 'emails', 'extIds' are empty.** IDs to remove from a list. You can pass a **maximum of 150 IDs** for removal in one request.\n",
                }),
            ),
          }),
          Schema.Struct({
            all: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "**Required if 'emails', 'extIds' and 'ids' are empty.** Remove all existing contacts from a list. A process will be created in this scenario. You can fetch the process details to know about the progress\n",
                jsonSchemaExamples: [true],
              }),
            ),
          }),
          Schema.Struct({
            extIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({
                  description: 'EXT_ID to remove from a list',
                  jsonSchemaExamples: ['ext132'],
                }),
              )
                .check(Schema.isMinLength(1), Schema.isMaxLength(150))
                .annotate({
                  description:
                    "**Required if 'all' is false, 'ids' and 'emails' are empty.** EXT_ID attributes to remove from a list. You can pass a **maximum of 150 EXT_ID attributes** for removal in one request.\n",
                }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/segments',
    describeRoute({
      operationId: 'getSegments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 2,
                    segments: [
                      {
                        categoryName: 'Name1',
                        id: 53,
                        segmentName: 'Segment1',
                        updatedAt: '2017-03-12T12:30:00Z',
                      },
                      {
                        categoryName: 'Name2',
                        id: 50,
                        segmentName: 'Segment2',
                        updatedAt: '2017-03-12T12:30:00Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of Segments in your account',
                          jsonSchemaExamples: [10],
                        }),
                    ),
                    segments: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          categoryName: Schema.String.annotate({
                            description: 'Name of the Segment Category',
                            jsonSchemaExamples: ['New Category'],
                          }),
                          id: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the segment',
                              jsonSchemaExamples: [23],
                            }),
                          segmentName: Schema.String.annotate({
                            description: 'Name of the Segment',
                            jsonSchemaExamples: ['My Segment'],
                          }),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                              jsonSchemaExamples: ['2017-03-13T17:05:09Z'],
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'Listing of all the segments available in your account',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Segments informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all the segments',
      description:
        'Retrieve all contact segments defined in your Brevo account with support for pagination and sorting. Results default to 10 segments per page (maximum 50) sorted in descending order of creation. Each segment includes its ID, name, category name, and last update timestamp.',
      tags: ['Contacts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(50n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/consent-groups',
    describeRoute({
      operationId: 'getConsentGroups',
      summary: 'List all consent groups',
      description:
        'Returns a paginated list of consent groups for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account. Returns `403` if the feature is not activated.</Note>',
      tags: ['ConsentGroups'],
      responses: {
        '200': {
          description: 'Paginated list of consent groups',
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    consentGroups: [
                      {
                        id: 1,
                        name: 'Newsletter EU',
                        description: 'Consent group for EU newsletter subscribers',
                        signupMode: 'manual',
                        contactsCount: 1234,
                        isDefault: false,
                        createdAt: '2024-01-15T10:00:00Z',
                        updatedAt: '2024-06-01T08:30:00Z',
                      },
                    ],
                    total: 1,
                    limit: 10,
                    offset: 0,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ConsentGroupsListResponseSchema)),
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Bad request. Possible error codes: `INVALID_ID` (invalid id filter value), `INVALID_SIGNUP_MODE` (invalid signupMode value).',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Consent Groups feature not enabled for this account. Error code: `CONSENT_GROUP_NOT_ENABLED`.',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Too Many Requests',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(50n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          signupMode: Schema.optionalKey(Schema.Literals(['manual', 'automatic'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts/consent-groups',
    describeRoute({
      operationId: 'createConsentGroup',
      summary: 'Create a consent group',
      description:
        'Creates a new consent group for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      tags: ['ConsentGroups'],
      responses: {
        '201': {
          description: 'Consent group created successfully',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsentGroupSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Bad request. Possible error codes: `MISSING_REQUIRED_FIELD` (name or signupMode missing), `INVALID_SIGNUP_MODE` (invalid signupMode value), `FIELD_TOO_LONG` (name exceeds 255 or description exceeds 500 characters), `INVALID_LIST_ID` (one or more listIds are invalid).',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Consent Groups feature not enabled for this account. Error code: `CONSENT_GROUP_NOT_ENABLED`.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'A consent group with this name already exists. Error code: `NAME_ALREADY_EXISTS`.',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateConsentGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/consent-groups/:id',
    describeRoute({
      operationId: 'getConsentGroup',
      summary: 'Get a consent group',
      description:
        'Returns a single consent group by ID for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      tags: ['ConsentGroups'],
      responses: {
        '200': {
          description: 'Consent group details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsentGroupSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad request. Error code: `INVALID_ID` (id must be a positive integer).',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Consent Groups feature not enabled for this account. Error code: `CONSENT_GROUP_NOT_ENABLED`.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Consent group not found. Error code: `CONSENT_GROUP_NOT_FOUND`.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/consent-groups/:id',
    describeRoute({
      operationId: 'updateConsentGroup',
      summary: 'Update a consent group',
      description:
        'Updates name, description, or signupMode of a consent group. At least one field must be provided.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      tags: ['ConsentGroups'],
      responses: {
        '200': {
          description: 'Updated consent group',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ConsentGroupSchema)) },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Bad request. Possible error codes: `INVALID_ID` (id must be a positive integer), `NO_FIELDS_TO_UPDATE` (no fields provided in request body), `INVALID_SIGNUP_MODE` (invalid signupMode value), `FIELD_TOO_LONG` (name exceeds 255 or description exceeds 500 characters).',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Consent Groups feature not enabled for this account. Error code: `CONSENT_GROUP_NOT_ENABLED`.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Consent group not found. Error code: `CONSENT_GROUP_NOT_FOUND`.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'A consent group with this name already exists. Error code: `NAME_ALREADY_EXISTS`.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateConsentGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/consent-groups/:id',
    describeRoute({
      operationId: 'deleteConsentGroup',
      summary: 'Delete a consent group',
      description:
        'Deletes a consent group by ID and removes it from all associated contacts.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
      tags: ['ConsentGroups'],
      responses: {
        '204': { description: 'Consent group deleted successfully' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad request. Error code: `INVALID_ID` (id must be a positive integer).',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Consent Groups feature not enabled for this account. Error code: `CONSENT_GROUP_NOT_ENABLED`.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Consent group not found. Error code: `CONSENT_GROUP_NOT_FOUND`.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:identifier',
    describeRoute({
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nThere are 2 ways to get a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL), phone_id (for SMS) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL, SMS and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, phone_id for SMS attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute <br><br>Along with the contact details, this endpoint will show the statistics of contact for the recent 90 days by default. To fetch the earlier statistics, please use Get contact campaign stats ``https://developers.brevo.com/reference/contacts-7#getcontactstats`` endpoint with the appropriate date ranges.',
      operationId: 'getContactInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    attributes: {
                      ADDRESS: '987 5th avenue',
                      AREA: 'NY',
                      CITY: 'New-York',
                      CIV: '1',
                      DOB: '1986-04-13',
                      FIRST_NAME: 'Peggy',
                      LAST_NAME: 'Rain',
                      SMS: '3087433387669',
                      ZIP_CODE: '87544',
                    },
                    createdAt: '2017-05-02T16:40:31Z',
                    email: 'peggy.rain@example.com',
                    emailBlacklisted: false,
                    id: 42,
                    listIds: [40],
                    modifiedAt: '2017-05-02T16:40:31Z',
                    smsBlacklisted: false,
                    whatsappBlacklisted: false,
                    statistics: {
                      clicked: [
                        {
                          campaignId: 21,
                          links: [
                            {
                              count: 2,
                              eventTime: '2016-05-03T21:25:01Z',
                              ip: '66.249.93.118',
                              url: 'https://url.domain.com/fbe5387ec717e333628380454f68670010b205ff/1/go?uid={EMAIL}&utm_source=brevo&utm_campaign=test_camp&utm_medium=email',
                            },
                          ],
                        },
                      ],
                      delivered: [
                        {
                          campaignId: 21,
                          count: 2,
                          eventTime: '2016-05-03T21:24:56Z',
                          ip: '66.249.93.118',
                        },
                      ],
                      messagesSent: [
                        { campaignId: 21, eventTime: '2016-05-03T20:15:13Z' },
                        { campaignId: 42, eventTime: '2016-10-17T10:30:01Z' },
                      ],
                      opened: [
                        {
                          campaignId: 21,
                          count: 2,
                          eventTime: '2016-05-03T21:24:56Z',
                          ip: '66.249.93.118',
                        },
                        {
                          campaignId: 68,
                          count: 1,
                          eventTime: '2017-01-30T13:56:40Z',
                          ip: '66.249.93.217',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = GetContactDetailsSchema
                    const M1 = Schema.Struct({
                      statistics: Schema.Struct({
                        clicked: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              campaignId: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'ID of the campaign which generated the event',
                                  jsonSchemaExamples: [3],
                                }),
                              links: Schema.Array(
                                Schema.Struct({
                                  count: Schema.Union([
                                    Schema.BigInt,
                                    Schema.Number.check(Schema.isInt()),
                                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                                  ])
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.BigInt,
                                        SchemaTransformation.transform({
                                          decode: (input) => BigInt(input),
                                          encode: (output) => output,
                                        }),
                                      ),
                                    )
                                    .check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    )
                                    .annotate({
                                      description: 'Number of clicks on this link for the campaign',
                                      jsonSchemaExamples: [1],
                                    }),
                                  eventTime: Schema.String.annotate({
                                    description: 'UTC date-time of the event',
                                    jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                                  }),
                                  ip: Schema.String.annotate({
                                    description: 'IP from which the user has clicked on the link',
                                    jsonSchemaExamples: ['165.87.3.15'],
                                  }),
                                  url: Schema.String.annotate({
                                    description: 'URL of the clicked link',
                                    jsonSchemaExamples: ['www.myshop.com'],
                                  }),
                                }),
                              ).annotate({
                                description: 'Listing of the clicked links for the campaign',
                              }),
                            }),
                          ).annotate({
                            description: 'Listing of the clicks generated by the contact',
                          }),
                        ),
                        complaints: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              campaignId: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'ID of the campaign which generated the event',
                                  jsonSchemaExamples: [3],
                                }),
                              eventTime: Schema.String.annotate({
                                description: 'UTC date-time of the event',
                                jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                              }),
                            }),
                          ).annotate({
                            description: 'Listing of the complaints generated by the contact',
                          }),
                        ),
                        delivered: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              campaignId: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'ID of the campaign which generated the event',
                                  jsonSchemaExamples: [3],
                                }),
                              eventTime: Schema.String.annotate({
                                description: 'UTC date-time of the event',
                                jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                              }),
                            }),
                          ).annotate({
                            description: 'Listing of the delivered campaign for the contact',
                          }),
                        ),
                        hardBounces: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              campaignId: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'ID of the campaign which generated the event',
                                  jsonSchemaExamples: [3],
                                }),
                              eventTime: Schema.String.annotate({
                                description: 'UTC date-time of the event',
                                jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                              }),
                            }),
                          ).annotate({
                            description: 'Listing of the hard bounces generated by the contact',
                          }),
                        ),
                        messagesSent: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              campaignId: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'ID of the campaign which generated the event',
                                  jsonSchemaExamples: [3],
                                }),
                              eventTime: Schema.String.annotate({
                                description: 'UTC date-time of the event',
                                jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                              }),
                            }),
                          ).annotate({
                            description: 'Listing of the sent campaign for the contact',
                          }),
                        ),
                        opened: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              campaignId: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'ID of the campaign which generated the event',
                                  jsonSchemaExamples: [3],
                                }),
                              count: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'Number of openings for the campaign',
                                  jsonSchemaExamples: [1],
                                }),
                              eventTime: Schema.String.annotate({
                                description: 'UTC date-time of the event',
                                jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                              }),
                              ip: Schema.String.annotate({
                                description: 'IP from which the user has opened the email',
                                jsonSchemaExamples: ['165.87.3.15'],
                              }),
                            }),
                          ).annotate({
                            description: 'Listing of the openings generated by the contact',
                          }),
                        ),
                        softBounces: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              campaignId: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'ID of the campaign which generated the event',
                                  jsonSchemaExamples: [3],
                                }),
                              eventTime: Schema.String.annotate({
                                description: 'UTC date-time of the event',
                                jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                              }),
                            }),
                          ).annotate({
                            description: 'Listing of the soft bounces generated by the contact',
                          }),
                        ),
                        transacAttributes: Schema.optionalKey(
                          Schema.Array(Schema.Struct({})).annotate({
                            description: 'Listing of the transactional attributes for the contact',
                          }),
                        ),
                        unsubscriptions: Schema.optionalKey(
                          Schema.Struct({
                            adminUnsubscription: Schema.Array(
                              Schema.Struct({
                                eventTime: Schema.String.annotate({
                                  description: 'UTC date-time of the event',
                                  jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                                }),
                                ip: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'IP from which the user has been unsubscribed',
                                    jsonSchemaExamples: ['165.87.3.15'],
                                  }),
                                ),
                              }),
                            ).annotate({
                              description: 'Contact has been unsubscribed from the administrator',
                            }),
                            userUnsubscription: Schema.Array(
                              Schema.Struct({
                                campaignId: Schema.Union([
                                  Schema.BigInt,
                                  Schema.Number.check(Schema.isInt()),
                                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                                ])
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.BigInt,
                                      SchemaTransformation.transform({
                                        decode: (input) => BigInt(input),
                                        encode: (output) => output,
                                      }),
                                    ),
                                  )
                                  .check(
                                    Schema.isBetweenBigInt({
                                      minimum: -9223372036854775808n,
                                      maximum: 9223372036854775807n,
                                    }),
                                  )
                                  .annotate({
                                    description: 'ID of the campaign which generated the event',
                                    jsonSchemaExamples: [3],
                                  }),
                                eventTime: Schema.String.annotate({
                                  description: 'UTC date-time of the event',
                                  jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                                }),
                                ip: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'IP from which the user has unsubscribed',
                                    jsonSchemaExamples: ['165.87.3.15'],
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                'Contact unsubscribe via unsubscription link in a campaign',
                            }),
                          }).annotate({
                            description: 'Listing of the unsubscription for the contact',
                          }),
                        ),
                      }).annotate({ description: 'Campaign statistics of the contact' }),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
          description: 'Contact informations',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Contact not found',
        },
      },
      summary: "Get a contact's details",
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.Union([
            Schema.String,
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifierType: Schema.optionalKey(
            Schema.Literals([
              'email_id',
              'phone_id',
              'contact_id',
              'ext_id',
              'whatsapp_id',
              'landline_number_id',
            ]),
          ),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:identifier',
    describeRoute({
      description:
        '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nThere are 2 ways to update a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute',
      operationId: 'updateContact',
      responses: {
        '204': { content: {}, description: 'Contact updated' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactErrorModelSchema)),
            },
          },
          description: 'bad request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactErrorModelSchema)),
            },
          },
          description: 'Contact not found',
        },
        '425': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactErrorModelSchema)),
            },
          },
          description: 'Too Early',
        },
      },
      summary: 'Update a contact',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.Union([
            Schema.String,
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifierType: Schema.optionalKey(
            Schema.Literals([
              'email_id',
              'contact_id',
              'ext_id',
              'phone_id',
              'whatsapp_id',
              'landline_number_id',
            ]),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Number,
                Schema.String,
                Schema.Boolean,
                Schema.Array(Schema.String),
              ]),
            ).annotate({
              description:
                'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
              jsonSchemaExamples: [
                {
                  COUNTRIES: ['India', 'China'],
                  EMAIL: 'newemail@domain.com',
                  FNAME: 'Ellie',
                  LNAME: 'Roger',
                },
              ],
            }),
          ),
          emailBlacklisted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
              jsonSchemaExamples: [false],
            }),
          ),
          ext_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Pass your own Id to update ext_id of a contact.',
              jsonSchemaExamples: ['updateExternalId'],
            }),
          ),
          listIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'Id of the list to add the contact to',
                  jsonSchemaExamples: [65],
                }),
            ).annotate({ description: 'Ids of the lists to add the contact to' }),
          ),
          smsBlacklisted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
              jsonSchemaExamples: [true],
            }),
          ),
          smtpBlacklistSender: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description:
                'transactional email forbidden sender for contact. Use only for email Contact',
            }),
          ),
          unlinkListIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'Id of the list to remove the contact from',
                  jsonSchemaExamples: [36],
                }),
            ).annotate({ description: 'Ids of the lists to remove the contact from' }),
          ),
          forceMerge: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:identifier',
    describeRoute({
      description:
        'There are 2 ways to delete a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute.',
      operationId: 'deleteContact',
      responses: {
        '204': { content: {}, description: 'Contact deleted' },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Contact not found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: "You're not allowed to delete registered email contact with Brevo",
        },
      },
      summary: 'Delete a contact',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.Union([
            Schema.String,
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifierType: Schema.optionalKey(
            Schema.Literals([
              'email_id',
              'contact_id',
              'ext_id',
              'phone_id',
              'whatsapp_id',
              'landline_number_id',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:identifier/campaignStats',
    describeRoute({
      operationId: 'getContactStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    clicked: [
                      {
                        campaignId: 21,
                        links: [
                          {
                            count: 2,
                            eventTime: '2016-05-03T21:25:01Z',
                            ip: '66.249.93.118',
                            url: 'https://url.domain.com/fbe5387ec717e333628380454f68670010b205ff/1/go?uid={EMAIL}&utm_source=brevo&utm_campaign=test_camp&utm_medium=email',
                          },
                        ],
                      },
                    ],
                    delivered: [
                      {
                        campaignId: 21,
                        count: 2,
                        eventTime: '2016-05-03T21:24:56Z',
                        ip: '66.249.93.118',
                      },
                    ],
                    messagesSent: [
                      { campaignId: 21, eventTime: '2016-05-03T20:15:13Z' },
                      { campaignId: 42, eventTime: '2016-10-17T10:30:01Z' },
                      { campaignId: 45, eventTime: '2016-11-09T11:45:02Z' },
                    ],
                    opened: [
                      {
                        campaignId: 21,
                        count: 2,
                        eventTime: '2016-05-03T21:24:56Z',
                        ip: '66.249.93.118',
                      },
                      {
                        campaignId: 45,
                        count: 1,
                        eventTime: '2017-01-30T13:56:40Z',
                        ip: '66.249.93.217',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    clicked: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          campaignId: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the campaign which generated the event',
                              jsonSchemaExamples: [3],
                            }),
                          links: Schema.Array(
                            Schema.Struct({
                              count: Schema.Union([
                                Schema.BigInt,
                                Schema.Number.check(Schema.isInt()),
                                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                              ])
                                .pipe(
                                  Schema.decodeTo(
                                    Schema.BigInt,
                                    SchemaTransformation.transform({
                                      decode: (input) => BigInt(input),
                                      encode: (output) => output,
                                    }),
                                  ),
                                )
                                .check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                )
                                .annotate({
                                  description: 'Number of clicks on this link for the campaign',
                                  jsonSchemaExamples: [1],
                                }),
                              eventTime: Schema.String.annotate({
                                description: 'UTC date-time of the event',
                                jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                              }),
                              ip: Schema.String.annotate({
                                description: 'IP from which the user has clicked on the link',
                                jsonSchemaExamples: ['165.87.3.15'],
                              }),
                              url: Schema.String.annotate({
                                description: 'URL of the clicked link',
                                jsonSchemaExamples: ['www.myshop.com'],
                              }),
                            }),
                          ),
                        }),
                      ),
                    ),
                    complaints: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          campaignId: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the campaign which generated the event',
                              jsonSchemaExamples: [3],
                            }),
                          eventTime: Schema.String.annotate({
                            description: 'UTC date-time of the event',
                            jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                          }),
                        }),
                      ),
                    ),
                    delivered: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          campaignId: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the campaign which generated the event',
                              jsonSchemaExamples: [3],
                            }),
                          eventTime: Schema.String.annotate({
                            description: 'UTC date-time of the event',
                            jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                          }),
                        }),
                      ),
                    ),
                    hardBounces: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          campaignId: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the campaign which generated the event',
                              jsonSchemaExamples: [3],
                            }),
                          eventTime: Schema.String.annotate({
                            description: 'UTC date-time of the event',
                            jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                          }),
                        }),
                      ),
                    ),
                    messagesSent: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          campaignId: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the campaign which generated the event',
                              jsonSchemaExamples: [3],
                            }),
                          eventTime: Schema.String.annotate({
                            description: 'UTC date-time of the event',
                            jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                          }),
                        }),
                      ),
                    ),
                    opened: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          campaignId: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the campaign which generated the event',
                              jsonSchemaExamples: [3],
                            }),
                          count: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'Number of openings of the campaign',
                              jsonSchemaExamples: [3],
                            }),
                          eventTime: Schema.String.annotate({
                            description: 'UTC date-time of the event',
                            jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                          }),
                          ip: Schema.String.annotate({
                            description: 'IP from which the user has opened the campaign',
                            jsonSchemaExamples: ['165.87.3.15'],
                          }),
                        }),
                      ),
                    ),
                    softBounces: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          campaignId: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the campaign which generated the event',
                              jsonSchemaExamples: [3],
                            }),
                          eventTime: Schema.String.annotate({
                            description: 'UTC date-time of the event',
                            jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                          }),
                        }),
                      ),
                    ),
                    transacAttributes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          orderDate: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'Date of the order',
                            jsonSchemaExamples: ['2017-03-12'],
                          }),
                          orderId: Schema.Union([
                            Schema.BigInt,
                            Schema.Number.check(Schema.isInt()),
                            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                          ])
                            .pipe(
                              Schema.decodeTo(
                                Schema.BigInt,
                                SchemaTransformation.transform({
                                  decode: (input) => BigInt(input),
                                  encode: (output) => output,
                                }),
                              ),
                            )
                            .check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            )
                            .annotate({
                              description: 'ID of the order',
                              jsonSchemaExamples: [248],
                            }),
                          orderPrice: Schema.Number.check(
                            Schema.isBetween({
                              minimum: -3.4028234663852886e38,
                              maximum: 3.4028234663852886e38,
                            }),
                          ).annotate({
                            description: 'Price of the order',
                            jsonSchemaExamples: [24.99],
                          }),
                        }),
                      ),
                    ),
                    unsubscriptions: Schema.optionalKey(
                      Schema.Struct({
                        adminUnsubscription: Schema.Array(
                          Schema.Struct({
                            eventTime: Schema.String.annotate({
                              description: 'UTC date-time of the event',
                              jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                            }),
                            ip: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'IP from which the user has been unsubscribed',
                                jsonSchemaExamples: ['165.87.3.15'],
                              }),
                            ),
                          }),
                        ).annotate({
                          description: 'Contact has been unsubscribed from the administrator',
                        }),
                        userUnsubscription: Schema.Array(
                          Schema.Struct({
                            campaignId: Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'ID of the campaign which generated the event',
                                jsonSchemaExamples: [3],
                              }),
                            eventTime: Schema.String.annotate({
                              description: 'UTC date-time of the event',
                              jsonSchemaExamples: ['2017-03-12T20:15:13Z'],
                            }),
                            ip: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'IP from which the user has unsubscribed',
                                jsonSchemaExamples: ['165.87.3.15'],
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Contact has unsubscribed via the unsubscription link in the email',
                        }),
                      }),
                    ),
                  }).annotate({ description: 'Campaign Statistics for the contact' }),
                ),
              ),
            },
          },
          description: 'Contact campaign statistics informations',
        },
        '400': ErrorModelResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Contact not found',
        },
      },
      summary: "Get email campaigns' statistics for a contact",
      description:
        'Retrieve email campaign statistics for a specific contact identified by email address or numeric ID. Statistics include messages sent, opens, clicks, hard/soft bounces, deliveries, unsubscriptions, complaints, and transactional attributes. By default, data covers the last 90 days; use startDate and endDate parameters (YYYY-MM-DD) to specify a custom range with a maximum span of 90 days.',
      tags: ['Contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.Union([
            Schema.String,
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
