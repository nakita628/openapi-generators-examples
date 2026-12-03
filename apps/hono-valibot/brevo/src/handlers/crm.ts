import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NoteDataSchema, TaskReminderSchema } from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/attributes',
    sValidator(
      'json',
      v.object({
        attributeType: v.pipe(
          v.picklist([
            'text',
            'user',
            'number',
            'single-select',
            'date',
            'boolean',
            'multi-choice',
          ]),
          v.description('The type of attribute (must be one of the defined enums)'),
          v.metadata({ examples: ['single-select'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description of the attribute'),
            v.metadata({ examples: ['This is a sample attribute description.'] }),
          ),
        ),
        label: v.pipe(
          v.string(),
          v.description('The label for the attribute (max 50 characters, cannot be empty)'),
          v.metadata({ examples: ['Attribute Label'] }),
        ),
        objectType: v.pipe(
          v.picklist(['companies', 'deals']),
          v.description(
            'The type of object the attribute belongs to. Must be either `companies` or `deals`.',
          ),
          v.metadata({ examples: ['companies'] }),
        ),
        optionsLabels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Options for multi-choice or single-select attributes'),
            v.metadata({ examples: [['Option 1', 'Option 2', 'Option 3']] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/crm/attributes/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/attributes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          label: v.pipe(
            v.string(),
            v.description('Attribute display label'),
            v.metadata({ examples: ['New label'] }),
          ),
          optionsLabels: v.pipe(
            v.array(
              v.strictObject({
                key: v.pipe(
                  v.string(),
                  v.description('Internal option identifier'),
                  v.metadata({ examples: ['value_1'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('Display label for the option'),
                  v.metadata({ examples: ['Updated value'] }),
                ),
              }),
            ),
            v.description('Updated labels for selectable options'),
          ),
          objectType: v.pipe(
            v.picklist(['companies', 'deals']),
            v.description(
              'The type of object the attribute belongs to, it cannot be updated after creation',
            ),
            v.metadata({ examples: ['companies'] }),
          ),
        }),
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
      v.object({
        'filters[attributes.deal_name]': v.optional(v.string()),
        'filters[attributes.deal_owner]': v.optional(v.string()),
        'filters[attributes.deal_stage]': v.optional(v.string()),
        'filters[attributes.pipeline]': v.optional(v.string()),
        'filters[linkedCompaniesIds]': v.optional(v.string()),
        'filters[linkedContactsIds]': v.optional(v.string()),
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '50',
        ),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        sortBy: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals',
    sValidator(
      'json',
      v.object({
        attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Attributes for deal creation To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you want to create a deal on a specific pipeline and stage you can use the following attributes `pipeline` and `deal_stage`. Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            ),
            v.metadata({ examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }] }),
          ),
        ),
        linkedCompaniesIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Company ids to be linked with deal'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
        ),
        linkedContactsIds: v.optional(
          v.pipe(
            v.array(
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
            ),
            v.description('Contact ids to be linked with deal'),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of deal'),
          v.metadata({ examples: ['Deal: Connect with company'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/deals/import',
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.file(),
            v.description(
              'The CSV file to upload.The file should have the first row as the mapping attribute. Some default attribute names are (a) deal_id [brevo mongoID to update deals] (b) associated_contact (c) associated_company (f) any other attribute with internal name\n',
            ),
            v.metadata({ examples: [false] }),
          ),
          mapping: v.pipe(
            v.object({}),
            v.description(
              'The mapping options in JSON format. Here is an example of the JSON structure: ```json {\n  "link_entities": true, // Determines whether to link related entities during the import process\n  "unlink_entities": false, // Determines whether to unlink related entities during the import process\n  "update_existing_records": true, // Determines whether to update based on deal ID or treat every row as create\n  "unset_empty_attributes": false // Determines whether to unset a specific attribute during update if the values input is blank\n} ```\n',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/deals/link-unlink/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          linkCompanyIds: v.pipe(
            v.array(v.string()),
            v.description('Company ids to be linked with deal'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          linkContactIds: v.pipe(
            v.array(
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
            ),
            v.description('Contact ids for contacts to be linked with deal'),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
          unlinkCompanyIds: v.pipe(
            v.array(v.string()),
            v.description('Company ids to be unlinked from deal'),
            v.metadata({
              examples: [
                ['61a5ce58c5d4795761045994', '61a5ce58c5d479576104595', '61a5ce58c5d4795761045996'],
              ],
            }),
          ),
          unlinkContactIds: v.pipe(
            v.array(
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
            ),
            v.description('Contact ids for contacts to be unlinked from deal'),
            v.metadata({ examples: [[4, 5, 6]] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/deals/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/deals/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/deals/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          attributes: v.pipe(
            v.object({}),
            v.description(
              'Attributes for deal update To assign owner of a Deal you can send attributes.deal_owner and utilize the account email or ID. If you wish to update the pipeline of a deal you need to provide the `pipeline` and the `deal_stage` Pipeline and deal_stage are ids you can fetch using this endpoint `/crm/pipeline/details/{pipelineID}`\n',
            ),
            v.metadata({ examples: [{ amount: 12, deal_owner: '6093d2425a9b436e9519d034' }] }),
          ),
          linkedCompaniesIds: v.pipe(
            v.array(v.string()),
            v.description(
              'Warning - Using PATCH on linkedCompaniesIds replaces the list of linked companies. Omitted IDs will be removed.',
            ),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          linkedContactsIds: v.pipe(
            v.array(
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
            ),
            v.description(
              'Warning - Using PATCH on linkedContactIds replaces the list of linked contacts. Omitted IDs will be removed.',
            ),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of deal'),
            v.metadata({ examples: ['Deal: Connect with client'] }),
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
      v.object({
        entity: v.optional(v.picklist(['companies', 'deals', 'contacts'])),
        entityIds: v.optional(v.string()),
        dateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        dateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '50',
        ),
        sort: v.optional(v.picklist(['asc', 'desc'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/files',
    sValidator(
      'form',
      v.object({
        companyId: v.optional(v.string()),
        contactId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        dealId: v.optional(v.string()),
        file: v.pipe(v.file(), v.description('File data to create a file.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/files/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/files/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/crm/files/:id/data', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/notes',
    sValidator(
      'query',
      v.object({
        entity: v.optional(v.picklist(['companies', 'deals', 'contacts'])),
        entityIds: v.optional(v.string()),
        dateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        dateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '50',
        ),
        sort: v.optional(v.picklist(['asc', 'desc'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm/notes', sValidator('json', NoteDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/crm/notes/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/notes/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/notes/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', NoteDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/pipeline/details', (c) => { throw new Error('Not implemented') })
  .get('/crm/pipeline/details/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/crm/pipeline/details/:pipelineID',
    sValidator('param', v.object({ pipelineID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/tasks',
    sValidator(
      'query',
      v.object({
        'filter[type]': v.optional(v.string()),
        'filter[status]': v.optional(v.picklist(['done', 'undone'])),
        'filter[date]': v.optional(v.picklist(['overdue', 'today', 'tomorrow', 'week', 'range'])),
        'filter[assignTo]': v.optional(v.string()),
        'filter[contacts]': v.optional(v.string()),
        'filter[deals]': v.optional(v.string()),
        'filter[companies]': v.optional(v.string()),
        dateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        dateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '50',
        ),
        sort: v.optional(v.picklist(['asc', 'desc'])),
        sortBy: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/tasks',
    sValidator(
      'json',
      v.object({
        assignToId: v.optional(
          v.pipe(
            v.string(),
            v.description('To assign a task to a user you can use either the account email or ID.'),
            v.metadata({ examples: ['5faab4b7f195bb3c4c31e62a'] }),
          ),
        ),
        companiesIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Companies ids for companies a task is linked to'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
        ),
        contactsIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Contact ids for contacts linked to this task'),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
        ),
        date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Task due date and time'),
          v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
        ),
        dealsIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Deal ids for deals a task is linked to'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
        ),
        done: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Task marked as done'),
            v.metadata({ examples: [false] }),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description('Duration of task in milliseconds [1 minute = 60000 ms]'),
            v.metadata({ examples: [600000] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of task'),
          v.metadata({ examples: ['Task: Connect with client'] }),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description('Notes added to a task'),
            v.metadata({ examples: ['In communication with client for resolution of queries.'] }),
          ),
        ),
        reminder: v.optional(TaskReminderSchema),
        taskTypeId: v.pipe(
          v.string(),
          v.description('Id for type of task e.g Call / Email / Meeting etc.'),
          v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/crm/tasks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/crm/tasks/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          assignToId: v.pipe(
            v.string(),
            v.description('To assign a task to a user you can use either the account email or ID.'),
            v.metadata({ examples: ['5faab4b7f195bb3c4c31e62a'] }),
          ),
          companiesIds: v.pipe(
            v.array(v.string()),
            v.description('Companies ids for companies a task is linked to'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          contactsIds: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Contact ids for contacts linked to this task'),
            v.metadata({ examples: [[1, 2, 3]] }),
          ),
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Task date/time'),
            v.metadata({ examples: ['2021-11-01T17:44:54.668Z'] }),
          ),
          dealsIds: v.pipe(
            v.array(v.string()),
            v.description('Deal ids for deals a task is linked to'),
            v.metadata({
              examples: [
                [
                  '61a5ce58c5d4795761045990',
                  '61a5ce58c5d4795761045991',
                  '61a5ce58c5d4795761045992',
                ],
              ],
            }),
          ),
          done: v.pipe(
            v.boolean(),
            v.description('Task marked as done'),
            v.metadata({ examples: [false] }),
          ),
          duration: v.pipe(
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
            v.description('Duration of task in milliseconds [1 minute = 60000 ms]'),
            v.metadata({ examples: [600000] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of task'),
            v.metadata({ examples: ['Task: Connect with client'] }),
          ),
          notes: v.pipe(
            v.string(),
            v.description('Notes added to a task'),
            v.metadata({ examples: ['In communication with client for resolution of queries.'] }),
          ),
          reminder: TaskReminderSchema,
          taskTypeId: v.pipe(
            v.string(),
            v.description('Id for type of task e.g Call / Email / Meeting etc.'),
            v.metadata({ examples: ['61a5cd07ca1347c82306ad09'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crm/tasktypes', (c) => { throw new Error('Not implemented') })
