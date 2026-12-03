import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DealSchema,
  FileDataSchema,
  NoteDataSchema,
  NoteSchema,
  PipelineSchema,
  PipelinesSchema,
  TaskReminderSchema,
  TaskSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmAttributes: t.procedure
    .input(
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
    )
    .output(type({ id: type('string').describe('Unique ID of the created attribute') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmAttributesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmAttributesId: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAttributesCompanies: t.procedure
    .output(
      type(
        type({
          'internalName?': type('string').describe('Internal name of the attribute'),
          'attributeTypeName?': type('string').describe('Type of the attribute'),
          'label?': type('string').describe('Display label of the attribute'),
          'attributeOptions?': type(type({ 'key?': 'string', 'value?': 'string' }))
            .array()
            .describe('Options for single-select or multi-choice attributes'),
          'isRequired?': type('boolean').describe('Whether this attribute is required'),
          'isValueReadonly?': type('boolean').describe('Whether this attribute value is read-only'),
        }).describe('Company attribute details'),
      )
        .array()
        .describe('List of company attributes'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmAttributesDeals: t.procedure
    .output(
      type(
        type({
          'internalName?': type('string').describe('Internal name of the attribute'),
          'attributeTypeName?': type('string').describe('Type of the attribute'),
          'label?': type('string').describe('Display label of the attribute'),
          'attributeOptions?': type(type({ 'key?': 'string', 'value?': 'string' }))
            .array()
            .describe('Options for single-select or multi-choice attributes'),
          'isRequired?': type('boolean').describe('Whether this attribute is required'),
          'isValueReadonly?': type('boolean').describe('Whether this attribute value is read-only'),
        }).describe('Deal attribute details'),
      )
        .array()
        .describe('List of deal attributes'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmDeals: t.procedure
    .input(
      type({
        'filters[attributes.deal_name]?': 'string',
        'filters[attributes.deal_owner]?': 'string',
        'filters[attributes.deal_stage]?': 'string',
        'filters[attributes.pipeline]?': 'string',
        'filters[linkedCompaniesIds]?': 'string',
        'filters[linkedContactsIds]?': 'string',
        'modifiedSince?': 'string',
        'createdSince?': 'string',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'sortBy?': 'string',
      }),
    )
    .output(
      type({ 'items?': type(DealSchema).array().describe('List of deals') }).describe(
        'List of Deals',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmDeals: t.procedure
    .input(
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
    )
    .output(type({ id: type('string').describe('Unique deal id') }).describe('Created deal id'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmDealsImport: t.procedure
    .output(type({ 'processId?': type('number.integer').describe('The ID of the import process') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmDealsLinkUnlinkId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmDealsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DealSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmDealsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmDealsId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmFiles: t.procedure
    .input(
      type({
        'entity?': "'companies' | 'deals' | 'contacts'",
        'entityIds?': 'string',
        'dateFrom?': 'number.integer',
        'dateTo?': 'number.integer',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    )
    .output(type(FileDataSchema).array().describe('List of files'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmFiles: t.procedure.output(FileDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmFilesId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'fileUrl?': type('string').describe('A unique link to download the requested file.'),
      }).describe('Downloadable file link'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmFilesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmFilesIdData: t.procedure
    .input(type({ id: 'string' }))
    .output(FileDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotes: t.procedure
    .input(
      type({
        'entity?': "'companies' | 'deals' | 'contacts'",
        'entityIds?': 'string',
        'dateFrom?': 'number.integer',
        'dateTo?': 'number.integer',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    )
    .output(type(NoteSchema).array().describe('List of notes'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmNotes: t.procedure
    .input(NoteDataSchema)
    .output(type({ 'id?': type('string').describe('Unique note Id') }).describe('Created Note ID'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmNotesId: t.procedure
    .input(type({ id: 'string' }))
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmNotesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmNotesId: t.procedure
    .input(
      type({
        id: 'string',
        'companyIds?': type('string[]').describe('Company Ids linked to a note'),
        'contactIds?': type('number.integer[]').describe('Contact Ids linked to a note'),
        'dealIds?': type('string[]').describe('Deal Ids linked to a note'),
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelineDetails: t.procedure.output(PipelineSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmPipelineDetailsAll: t.procedure.output(PipelinesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmPipelineDetailsPipelineID: t.procedure
    .input(type({ pipelineID: 'string' }))
    .output(PipelinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasks: t.procedure
    .input(
      type({
        'filter[type]?': 'string',
        'filter[status]?': "'done' | 'undone'",
        'filter[date]?': "'overdue' | 'today' | 'tomorrow' | 'week' | 'range'",
        'filter[assignTo]?': 'string',
        'filter[contacts]?': 'string',
        'filter[deals]?': 'string',
        'filter[companies]?': 'string',
        'dateFrom?': 'number.integer',
        'dateTo?': 'number.integer',
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'sortBy?': 'string',
      }),
    )
    .output(
      type({ 'items?': type(TaskSchema).array().describe('List of tasks') }).describe(
        'List of tasks',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmTasks: t.procedure
    .input(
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
    )
    .output(type({ id: type('string').describe('Unique task id') }).describe('Task Details'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasksId: t.procedure
    .input(type({ id: 'string' }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmTasksId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCrmTasksId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTasktypes: t.procedure
    .output(
      type(
        type({
          'id?': type('string').describe('Id of task type'),
          'title?': type('string').describe('Title of task type'),
        }),
      )
        .array()
        .describe('List of task types'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
