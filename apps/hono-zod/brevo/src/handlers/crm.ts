import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NoteDataSchema, TaskReminderSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/attributes',
    sValidator(
      'json',
      z.object({
        attributeType: z
          .enum(['text', 'user', 'number', 'single-select', 'date', 'boolean', 'multi-choice'])
          .meta({
            description: 'The type of attribute (must be one of the defined enums)',
            examples: ['single-select'],
          }),
        description: z
          .string()
          .meta({
            description: 'A description of the attribute',
            examples: ['This is a sample attribute description.'],
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description: 'The label for the attribute (max 50 characters, cannot be empty)',
            examples: ['Attribute Label'],
          }),
        objectType: z
          .enum(['companies', 'deals'])
          .meta({
            description:
              'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
            examples: ['companies'],
          }),
        optionsLabels: z
          .array(z.string())
          .meta({
            description: 'Options for multi-choice or single-select attributes',
            examples: [['Option 1', 'Option 2', 'Option 3']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/crm/attributes/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/attributes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        label: z
          .string()
          .meta({ description: 'Attribute display label', examples: ['New label'] })
          .exactOptional(),
        optionsLabels: z
          .array(
            z.strictObject({
              key: z
                .string()
                .meta({ description: 'Internal option identifier', examples: ['value_1'] }),
              value: z
                .string()
                .meta({ description: 'Display label for the option', examples: ['Updated value'] }),
            }),
          )
          .meta({ description: 'Updated labels for selectable options' })
          .exactOptional(),
        objectType: z
          .enum(['companies', 'deals'])
          .meta({
            description:
              'The type of object the attribute belongs to, it cannot be updated after creation',
            examples: ['companies'],
          })
          .exactOptional(),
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
      z.object({
        'filters[attributes.deal_name]': z.string().exactOptional(),
        'filters[attributes.deal_owner]': z.string().exactOptional(),
        'filters[attributes.deal_stage]': z.string().exactOptional(),
        'filters[attributes.pipeline]': z.string().exactOptional(),
        'filters[linkedCompaniesIds]': z.string().exactOptional(),
        'filters[linkedContactsIds]': z.string().exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals',
    sValidator(
      'json',
      z.object({
        attributes: z
          .object({})
          .meta({
            description:
              'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
          })
          .exactOptional(),
        linkedCompaniesIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'Contact ids to be linked with deal', examples: [[1, 2, 3]] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of deal', examples: ['Deal: Connect with company'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals/import',
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
            examples: [false],
          })
          .exactOptional(),
        mapping: z
          .object({})
          .meta({
            description:
              'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/deals/link-unlink/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        linkCompanyIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be linked with deal',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        unlinkCompanyIds: z
          .array(z.string())
          .meta({
            description: 'Company ids to be unlinked from deal',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          })
          .exactOptional(),
        unlinkContactIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Contact ids for contacts to be unlinked from deal',
            examples: [[4, 5, 6]],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/deals/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/deals/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/deals/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        attributes: z
          .object({})
          .meta({
            description:
              'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
          })
          .exactOptional(),
        linkedCompaniesIds: z
          .array(z.string())
          .meta({
            description:
              'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        linkedContactsIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of deal', examples: ['Deal: Connect with client'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files',
    sValidator(
      'query',
      z.object({
        entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
        entityIds: z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/files',
    sValidator(
      'form',
      z.object({
        companyId: z.string().exactOptional(),
        contactId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        dealId: z.string().exactOptional(),
        file: z.file().meta({ description: 'File data to create a file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/files/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/files/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/crm/files/:id/data', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/notes',
    sValidator(
      'query',
      z.object({
        entity: z.enum(['companies', 'deals', 'contacts']).exactOptional(),
        entityIds: z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/notes', sValidator('json', NoteDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/crm/notes/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/notes/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/notes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', NoteDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/pipeline/details', (c) => { throw new Error('Not implemented') })
  .get('/crm/pipeline/details/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/pipeline/details/:pipelineID',
    sValidator('param', z.object({ pipelineID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasks',
    sValidator(
      'query',
      z.object({
        'filter[type]': z.string().exactOptional(),
        'filter[status]': z.enum(['done', 'undone']).exactOptional(),
        'filter[date]': z.enum(['overdue', 'today', 'tomorrow', 'week', 'range']).exactOptional(),
        'filter[assignTo]': z.string().exactOptional(),
        'filter[contacts]': z.string().exactOptional(),
        'filter[deals]': z.string().exactOptional(),
        'filter[companies]': z.string().exactOptional(),
        dateFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        dateTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
        sort: z.enum(['asc', 'desc']).exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/tasks',
    sValidator(
      'json',
      z.object({
        assignToId: z
          .string()
          .meta({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          })
          .exactOptional(),
        companiesIds: z
          .array(z.string())
          .meta({
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        contactsIds: z
          .array(z.int())
          .meta({
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Task due date and time', examples: ['2021-11-01T17:44:54.668Z'] }),
        dealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Task marked as done', examples: [false] })
          .exactOptional(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of task', examples: ['Task: Connect with client'] }),
        notes: z
          .string()
          .meta({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          })
          .exactOptional(),
        reminder: TaskReminderSchema.exactOptional(),
        taskTypeId: z
          .string()
          .meta({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasks/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/tasks/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/tasks/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        assignToId: z
          .string()
          .meta({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          })
          .exactOptional(),
        companiesIds: z
          .array(z.string())
          .meta({
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        contactsIds: z
          .array(z.int())
          .meta({
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          })
          .exactOptional(),
        date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Task date/time', examples: ['2021-11-01T17:44:54.668Z'] })
          .exactOptional(),
        dealsIds: z
          .array(z.string())
          .meta({
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Task marked as done', examples: [false] })
          .exactOptional(),
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of task', examples: ['Task: Connect with client'] })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          })
          .exactOptional(),
        reminder: TaskReminderSchema.exactOptional(),
        taskTypeId: z
          .string()
          .meta({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasktypes', (c) => { throw new Error('Not implemented') })
