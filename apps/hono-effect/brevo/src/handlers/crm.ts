import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { NoteDataSchema, TaskReminderSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/attributes',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributeType: Schema.Literals([
            'text',
            'user',
            'number',
            'single-select',
            'date',
            'boolean',
            'multi-choice',
          ]).annotate({
            description: 'The type of attribute (must be one of the defined enums)',
            jsonSchemaExamples: ['single-select'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the attribute',
              jsonSchemaExamples: ['This is a sample attribute description.'],
            }),
          ),
          label: Schema.String.annotate({
            description: 'The label for the attribute (max 50 characters, cannot be empty)',
            jsonSchemaExamples: ['Attribute Label'],
          }),
          objectType: Schema.Literals(['companies', 'deals']).annotate({
            description:
              'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
            jsonSchemaExamples: ['companies'],
          }),
          optionsLabels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Options for multi-choice or single-select attributes',
              jsonSchemaExamples: [['Option 1', 'Option 2', 'Option 3']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/attributes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/attributes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            label: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Attribute display label',
                jsonSchemaExamples: ['New label'],
              }),
            ),
            optionsLabels: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    key: Schema.String.annotate({
                      description: 'Internal option identifier',
                      jsonSchemaExamples: ['value_1'],
                    }),
                    value: Schema.String.annotate({
                      description: 'Display label for the option',
                      jsonSchemaExamples: ['Updated value'],
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['key', 'value'].includes(key)),
                  ),
                ),
              ).annotate({ description: 'Updated labels for selectable options' }),
            ),
            objectType: Schema.optionalKey(
              Schema.Literals(['companies', 'deals']).annotate({
                description:
                  'The type of object the attribute belongs to, it cannot be updated after creation',
                jsonSchemaExamples: ['companies'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['label', 'optionsLabels', 'objectType'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/attributes/companies', (c) => { throw new Error('Not implemented') })
  .get('/crm/attributes/deals', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/deals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filters[attributes.deal_name]': Schema.optionalKey(Schema.String),
          'filters[attributes.deal_owner]': Schema.optionalKey(Schema.String),
          'filters[attributes.deal_stage]': Schema.optionalKey(Schema.String),
          'filters[attributes.pipeline]': Schema.optionalKey(Schema.String),
          'filters[linkedCompaniesIds]': Schema.optionalKey(Schema.String),
          'filters[linkedContactsIds]': Schema.optionalKey(Schema.String),
          modifiedSince: Schema.optionalKey(Schema.String),
          createdSince: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
              jsonSchemaExamples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
            }),
          ),
          linkedCompaniesIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Company ids to be linked with deal',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          linkedContactsIds: Schema.optionalKey(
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
                ),
            ).annotate({
              description: 'Contact ids to be linked with deal',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of deal',
            jsonSchemaExamples: ['Deal: Connect with company'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals/import',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
              jsonSchemaExamples: [false],
            }),
          ),
          mapping: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/deals/link-unlink/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkCompanyIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Company ids to be linked with deal',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          linkContactIds: Schema.optionalKey(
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
                ),
            ).annotate({
              description: 'Contact ids for contacts to be linked with deal',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          unlinkCompanyIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Company ids to be unlinked from deal',
              jsonSchemaExamples: [
                ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
              ],
            }),
          ),
          unlinkContactIds: Schema.optionalKey(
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
                ),
            ).annotate({
              description: 'Contact ids for contacts to be unlinked from deal',
              jsonSchemaExamples: [[4, 5, 6]],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/deals/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/deals/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/deals/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
              jsonSchemaExamples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
            }),
          ),
          linkedCompaniesIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          linkedContactsIds: Schema.optionalKey(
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
                ),
            ).annotate({
              description:
                'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of deal',
              jsonSchemaExamples: ['Deal: Connect with client'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(Schema.Literals(['companies', 'deals', 'contacts'])),
          entityIds: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(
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
          ),
          dateTo: Schema.optionalKey(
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
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/files',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          companyId: Schema.optionalKey(Schema.String),
          contactId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          dealId: Schema.optionalKey(Schema.String),
          file: Schema.instanceOf(File).annotate({ description: 'File data to create a file.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/files/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files/:id/data',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/notes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity: Schema.optionalKey(Schema.Literals(['companies', 'deals', 'contacts'])),
          entityIds: Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(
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
          ),
          dateTo: Schema.optionalKey(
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
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/notes', sValidator('json', Schema.toStandardSchemaV1(NoteDataSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/notes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/notes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/notes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NoteDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/pipeline/details', (c) => { throw new Error('Not implemented') })
  .get('/crm/pipeline/details/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/pipeline/details/:pipelineID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pipelineID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[type]': Schema.optionalKey(Schema.String),
          'filter[status]': Schema.optionalKey(Schema.Literals(['done', 'undone'])),
          'filter[date]': Schema.optionalKey(
            Schema.Literals(['overdue', 'today', 'tomorrow', 'week', 'range']),
          ),
          'filter[assignTo]': Schema.optionalKey(Schema.String),
          'filter[contacts]': Schema.optionalKey(Schema.String),
          'filter[deals]': Schema.optionalKey(Schema.String),
          'filter[companies]': Schema.optionalKey(Schema.String),
          dateFrom: Schema.optionalKey(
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
          ),
          dateTo: Schema.optionalKey(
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
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sortBy: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/tasks',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignToId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'To assign a task to a user you can use either the account email or ID.',
              jsonSchemaExamples: ['5faab4b7f195bb3c4c31e62a'],
            }),
          ),
          companiesIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Companies ids for companies a task is linked to',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          contactsIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Contact ids for contacts linked to this task',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Task due date and time',
            jsonSchemaExamples: ['2021-11-01T17:44:54.668Z'],
          }),
          dealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids for deals a task is linked to',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          done: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Task marked as done',
              jsonSchemaExamples: [false],
            }),
          ),
          duration: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
                jsonSchemaExamples: [600000],
              }),
          ),
          name: Schema.String.annotate({
            description: 'Name of task',
            jsonSchemaExamples: ['Task: Connect with client'],
          }),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes added to a task',
              jsonSchemaExamples: ['In communication with client for resolution of queries.'],
            }),
          ),
          reminder: Schema.optionalKey(TaskReminderSchema),
          taskTypeId: Schema.String.annotate({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            jsonSchemaExamples: ['61a5cd07ca1347c82306ad09'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/tasks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/tasks/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignToId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'To assign a task to a user you can use either the account email or ID.',
              jsonSchemaExamples: ['5faab4b7f195bb3c4c31e62a'],
            }),
          ),
          companiesIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Companies ids for companies a task is linked to',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          contactsIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Contact ids for contacts linked to this task',
              jsonSchemaExamples: [[1, 2, 3]],
            }),
          ),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Task date/time',
              jsonSchemaExamples: ['2021-11-01T17:44:54.668Z'],
            }),
          ),
          dealsIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Deal ids for deals a task is linked to',
              jsonSchemaExamples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          done: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Task marked as done',
              jsonSchemaExamples: [false],
            }),
          ),
          duration: Schema.optionalKey(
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
                description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
                jsonSchemaExamples: [600000],
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of task',
              jsonSchemaExamples: ['Task: Connect with client'],
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes added to a task',
              jsonSchemaExamples: ['In communication with client for resolution of queries.'],
            }),
          ),
          reminder: Schema.optionalKey(TaskReminderSchema),
          taskTypeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Id for type of task e.g Call / Email / Meeting etc.',
              jsonSchemaExamples: ['61a5cd07ca1347c82306ad09'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasktypes', (c) => { throw new Error('Not implemented') })
