import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { NoteDataSchema, TaskReminderSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/attributes',
    tbValidator(
      'json',
      Type.Object({
        attributeType: Type.Union(
          [
            Type.Literal('text'),
            Type.Literal('user'),
            Type.Literal('number'),
            Type.Literal('single-select'),
            Type.Literal('date'),
            Type.Literal('boolean'),
            Type.Literal('multi-choice'),
          ],
          {
            description: 'The type of attribute (must be one of the defined enums)',
            examples: ['single-select'],
          },
        ),
        description: Type.Optional(
          Type.String({
            description: 'A description of the attribute',
            examples: ['This is a sample attribute description.'],
          }),
        ),
        label: Type.String({
          description: 'The label for the attribute (max 50 characters, cannot be empty)',
          examples: ['Attribute Label'],
        }),
        objectType: Type.Union([Type.Literal('companies'), Type.Literal('deals')], {
          description:
            'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
          examples: ['companies'],
        }),
        optionsLabels: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Options for multi-choice or single-select attributes',
            examples: [['Option 1', 'Option 2', 'Option 3']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/attributes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/attributes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          label: Type.Optional(
            Type.String({ description: 'Attribute display label', examples: ['New label'] }),
          ),
          optionsLabels: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  key: Type.String({
                    description: 'Internal option identifier',
                    examples: ['value_1'],
                  }),
                  value: Type.String({
                    description: 'Display label for the option',
                    examples: ['Updated value'],
                  }),
                },
                { additionalProperties: false },
              ),
              { description: 'Updated labels for selectable options' },
            ),
          ),
          objectType: Type.Optional(
            Type.Union([Type.Literal('companies'), Type.Literal('deals')], {
              description:
                'The type of object the attribute belongs to, it cannot be updated after creation',
              examples: ['companies'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/attributes/companies', (c) => { throw new Error('Not implemented') })
  .get('/crm/attributes/deals', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/deals',
    tbValidator(
      'query',
      Type.Object({
        'filters[attributes.deal_name]': Type.Optional(Type.String()),
        'filters[attributes.deal_owner]': Type.Optional(Type.String()),
        'filters[attributes.deal_stage]': Type.Optional(Type.String()),
        'filters[attributes.pipeline]': Type.Optional(Type.String()),
        'filters[linkedCompaniesIds]': Type.Optional(Type.String()),
        'filters[linkedContactsIds]': Type.Optional(Type.String()),
        modifiedSince: Type.Optional(Type.String()),
        createdSince: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        sortBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals',
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
              examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
            },
          ),
        ),
        linkedCompaniesIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        linkedContactsIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Contact ids to be linked with deal',
            examples: [[1, 2, 3]],
          }),
        ),
        name: Type.String({
          description: 'Name of deal',
          examples: ['Deal: Connect with company'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals/import',
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.String({
            description:
              'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
            examples: [false],
          }),
        ),
        mapping: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/deals/link-unlink/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        linkCompanyIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Company ids to be linked with deal',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        linkContactIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Contact ids for contacts to be linked with deal',
            examples: [[1, 2, 3]],
          }),
        ),
        unlinkCompanyIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Company ids to be unlinked from deal',
            examples: [
              ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
            ],
          }),
        ),
        unlinkContactIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Contact ids for contacts to be unlinked from deal',
            examples: [[4, 5, 6]],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/deals/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/deals/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/deals/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
              examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }],
            },
          ),
        ),
        linkedCompaniesIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        linkedContactsIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description:
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            examples: [[1, 2, 3]],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name of deal', examples: ['Deal: Connect with client'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/files',
    tbValidator(
      'query',
      Type.Object({
        entity: Type.Optional(
          Type.Union([Type.Literal('companies'), Type.Literal('deals'), Type.Literal('contacts')]),
        ),
        entityIds: Type.Optional(Type.String()),
        dateFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dateTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/files',
    tbValidator(
      'form',
      Type.Object({
        companyId: Type.Optional(Type.String()),
        contactId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dealId: Type.Optional(Type.String()),
        file: Type.String({ description: 'File data to create a file.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/files/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/files/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/crm/files/:id/data', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/notes',
    tbValidator(
      'query',
      Type.Object({
        entity: Type.Optional(
          Type.Union([Type.Literal('companies'), Type.Literal('deals'), Type.Literal('contacts')]),
        ),
        entityIds: Type.Optional(Type.String()),
        dateFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dateTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/notes', tbValidator('json', NoteDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/crm/notes/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/notes/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/notes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', NoteDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/pipeline/details', (c) => { throw new Error('Not implemented') })
  .get('/crm/pipeline/details/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/pipeline/details/:pipelineID',
    tbValidator('param', Type.Object({ pipelineID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasks',
    tbValidator(
      'query',
      Type.Object({
        'filter[type]': Type.Optional(Type.String()),
        'filter[status]': Type.Optional(Type.Union([Type.Literal('done'), Type.Literal('undone')])),
        'filter[date]': Type.Optional(
          Type.Union([
            Type.Literal('overdue'),
            Type.Literal('today'),
            Type.Literal('tomorrow'),
            Type.Literal('week'),
            Type.Literal('range'),
          ]),
        ),
        'filter[assignTo]': Type.Optional(Type.String()),
        'filter[contacts]': Type.Optional(Type.String()),
        'filter[deals]': Type.Optional(Type.String()),
        'filter[companies]': Type.Optional(Type.String()),
        dateFrom: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dateTo: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        sortBy: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/tasks',
    tbValidator(
      'json',
      Type.Object({
        assignToId: Type.Optional(
          Type.String({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          }),
        ),
        companiesIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        contactsIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          }),
        ),
        date: Type.String({
          format: 'date-time',
          description: 'Task due date and time',
          examples: ['2021-11-01T17:44:54.668Z'],
        }),
        dealsIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        done: Type.Optional(
          Type.Boolean({ description: 'Task marked as done', examples: [false] }),
        ),
        duration: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          }),
        ),
        name: Type.String({ description: 'Name of task', examples: ['Task: Connect with client'] }),
        notes: Type.Optional(
          Type.String({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          }),
        ),
        reminder: Type.Optional(TaskReminderSchema),
        taskTypeId: Type.String({
          description: 'Id for type of task e.g Call / Email / Meeting etc.',
          examples: ['61a5cd07ca1347c82306ad09'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasks/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/tasks/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        assignToId: Type.Optional(
          Type.String({
            description: 'To assign a task to a user you can use either the account email or ID.',
            examples: ['5faab4b7f195bb3c4c31e62a'],
          }),
        ),
        companiesIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Companies ids for companies a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        contactsIds: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Contact ids for contacts linked to this task',
            examples: [[1, 2, 3]],
          }),
        ),
        date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Task date/time',
            examples: ['2021-11-01T17:44:54.668Z'],
          }),
        ),
        dealsIds: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Deal ids for deals a task is linked to',
            examples: [
              ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
            ],
          }),
        ),
        done: Type.Optional(
          Type.Boolean({ description: 'Task marked as done', examples: [false] }),
        ),
        duration: Type.Optional(
          Type.Integer({
            description: 'Duration of task in milliseconds [1 minute = 60000 ms]',
            examples: [600000],
          }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Name of task', examples: ['Task: Connect with client'] }),
        ),
        notes: Type.Optional(
          Type.String({
            description: 'Notes added to a task',
            examples: ['In communication with client for resolution of queries.'],
          }),
        ),
        reminder: Type.Optional(TaskReminderSchema),
        taskTypeId: Type.Optional(
          Type.String({
            description: 'Id for type of task e.g Call / Email / Meeting etc.',
            examples: ['61a5cd07ca1347c82306ad09'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasktypes', (c) => { throw new Error('Not implemented') })
