import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NoteDataSchema, TaskReminderSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/attributes',
    sValidator(
      'json',
      type({
        attributeType: type(
          "'text' | 'user' | 'number' | 'single-select' | 'date' | 'boolean' | 'multi-choice'",
        ).describe('The type of attribute (must be one of the defined enums)'),
        'description?': type('string').describe('A description of the attribute'),
        label: type('string').describe(
          'The label for the attribute (max 50 characters, cannot be empty)',
        ),
        objectType: type("'companies' | 'deals'").describe(
          'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
        ),
        'optionsLabels?': type('string[]').describe(
          'Options for multi-choice or single-select attributes',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/crm/attributes/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/attributes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'label?': type('string').describe('Attribute display label'),
        'optionsLabels?': type(
          type({
            key: type('string').describe('Internal option identifier'),
            value: type('string').describe('Display label for the option'),
            '+': 'reject',
          }),
        )
          .array()
          .describe('Updated labels for selectable options'),
        'objectType?': type("'companies' | 'deals'").describe(
          'The type of object the attribute belongs to, it cannot be updated after creation',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/attributes/companies', (c) => { throw new Error('Not implemented') })
  .get('/crm/attributes/deals', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/deals',
    sValidator(
      'query',
      type({
        'filters[attributes.deal_name]?': 'string',
        'filters[attributes.deal_owner]?': 'string',
        'filters[attributes.deal_stage]?': 'string',
        'filters[attributes.pipeline]?': 'string',
        'filters[linkedCompaniesIds]?': 'string',
        'filters[linkedContactsIds]?': 'string',
        'modifiedSince?': 'string',
        'createdSince?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'sortBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals',
    sValidator(
      'json',
      type({
        'attributes?': type({}).describe(
          'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
        ),
        'linkedCompaniesIds?': type('string[]').describe('Company ids to be linked with deal'),
        'linkedContactsIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids to be linked with deal'),
        name: type('string').describe('Name of deal'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals/import',
    sValidator(
      'form',
      type({
        'file?': type('File').describe(
          'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
        ),
        'mapping?': type({}).describe(
          'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/deals/link-unlink/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'linkCompanyIds?': type('string[]').describe('Company ids to be linked with deal'),
        'linkContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids for contacts to be linked with deal'),
        'unlinkCompanyIds?': type('string[]').describe('Company ids to be unlinked from deal'),
        'unlinkContactIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Contact ids for contacts to be unlinked from deal'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/deals/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/deals/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/deals/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'attributes?': type({}).describe(
          'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
        ),
        'linkedCompaniesIds?': type('string[]').describe(
          'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
        ),
        'linkedContactsIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
          ),
        'name?': type('string').describe('Name of deal'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files',
    sValidator(
      'query',
      type({
        'entity?': "'companies' | 'deals' | 'contacts'",
        'entityIds?': 'string',
        'dateFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dateTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/files',
    sValidator(
      'form',
      type({
        'companyId?': 'string',
        'contactId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'dealId?': 'string',
        file: type('File').describe('File data to create a file.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/files/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/files/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/crm/files/:id/data', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/notes',
    sValidator(
      'query',
      type({
        'entity?': "'companies' | 'deals' | 'contacts'",
        'entityIds?': 'string',
        'dateFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dateTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/notes', sValidator('json', NoteDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/crm/notes/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/notes/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/notes/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', NoteDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/pipeline/details', (c) => { throw new Error('Not implemented') })
  .get('/crm/pipeline/details/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/pipeline/details/:pipelineID',
    sValidator('param', type({ pipelineID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasks',
    sValidator(
      'query',
      type({
        'filter[type]?': 'string',
        'filter[status]?': "'done' | 'undone'",
        'filter[date]?': "'overdue' | 'today' | 'tomorrow' | 'week' | 'range'",
        'filter[assignTo]?': 'string',
        'filter[contacts]?': 'string',
        'filter[deals]?': 'string',
        'filter[companies]?': 'string',
        'dateFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dateTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'sortBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/tasks',
    sValidator(
      'json',
      type({
        'assignToId?': type('string').describe(
          'To assign a task to a user you can use either the account email or ID.',
        ),
        'companiesIds?': type('string[]').describe(
          'Companies ids for companies a task is linked to',
        ),
        'contactsIds?': type('number.integer[]').describe(
          'Contact ids for contacts linked to this task',
        ),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Task due date and time'),
        'dealsIds?': type('string[]').describe('Deal ids for deals a task is linked to'),
        'done?': type('boolean').describe('Task marked as done'),
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Duration of task in milliseconds [1 minute = 60000 ms]'),
        name: type('string').describe('Name of task'),
        'notes?': type('string').describe('Notes added to a task'),
        'reminder?': TaskReminderSchema,
        taskTypeId: type('string').describe('Id for type of task e.g Call / Email / Meeting etc.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/tasks/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/tasks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'assignToId?': type('string').describe(
          'To assign a task to a user you can use either the account email or ID.',
        ),
        'companiesIds?': type('string[]').describe(
          'Companies ids for companies a task is linked to',
        ),
        'contactsIds?': type('number.integer[]').describe(
          'Contact ids for contacts linked to this task',
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Task date/time'),
        'dealsIds?': type('string[]').describe('Deal ids for deals a task is linked to'),
        'done?': type('boolean').describe('Task marked as done'),
        'duration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Duration of task in milliseconds [1 minute = 60000 ms]'),
        'name?': type('string').describe('Name of task'),
        'notes?': type('string').describe('Notes added to a task'),
        'reminder?': TaskReminderSchema,
        'taskTypeId?': type('string').describe(
          'Id for type of task e.g Call / Email / Meeting etc.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasktypes', (c) => { throw new Error('Not implemented') })
