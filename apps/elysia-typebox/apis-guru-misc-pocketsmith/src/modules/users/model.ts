import { t, type UnwrapSchema } from 'elysia'
import {
  AccountSchema,
  AttachmentSchema,
  BudgetAnalysisPackageSchema,
  CategorySchema,
  CategoryRuleSchema,
  EventSchema,
  InstitutionSchema,
  SavedSearchSchema,
  TransactionSchema,
  TransactionAccountSchema,
} from '../../components/schemas'

export const UsersModel = {
  getUsersByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putUsersByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putUsersByIdBody: t.Object({
    always_show_base_currency: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the user wishes to have all monetary values converted to their base currency.',
      }),
    ),
    base_currency_code: t.Optional(
      t.String({ example: 'nzd', description: 'A new base currency code for the user.' }),
    ),
    beta_user: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the user is a beta user, and wishes to try out new features.',
      }),
    ),
    email: t.Optional(
      t.String({ example: 'foo@bar.com', description: 'A new email address for the user.' }),
    ),
    name: t.Optional(
      t.String({ example: 'John Appleseed', description: 'A new name for the user.' }),
    ),
    time_zone: t.Optional(
      t.String({ example: 'Auckland', description: 'A new time zone for the user.' }),
    ),
    week_start_day: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
      }),
    ),
  }),
  getUsersByIdAccountsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdAccountsResponse200: t.Array(AccountSchema),
  putUsersByIdAccountsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putUsersByIdAccountsBody: t.Object({
    accounts: t.Array(AccountSchema, {
      description: 'List the account objects in their new display order.',
    }),
  }),
  putUsersByIdAccountsResponse200: t.Array(AccountSchema),
  postUsersByIdAccountsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postUsersByIdAccountsBody: t.Object({
    currency_code: t.String({ example: 'NZD', description: 'A currency code for the account.' }),
    institution_id: t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The ID of the institution to create this account in.',
    }),
    title: t.String({ example: 'Foo', description: 'A title for the account.' }),
    type: t.UnionEnum(
      [
        'bank',
        'credits',
        'cash',
        'loans',
        'mortgage',
        'stocks',
        'vehicle',
        'property',
        'insurance',
        'other_asset',
        'other_liability',
      ],
      { example: 'bank', description: 'The type of the account.', default: undefined },
    ),
  }),
  getUsersByIdAttachmentsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdAttachmentsQuery: t.Object({
    unassigned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUsersByIdAttachmentsResponse200: t.Array(AttachmentSchema),
  postUsersByIdAttachmentsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postUsersByIdAttachmentsBody: t.Object({
    file_data: t.Optional(
      t.String({
        pattern: '^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$',
        description:
          'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
      }),
    ),
    file_name: t.Optional(
      t.String({ example: 'taxi.png', description: 'The file name of the attachment.' }),
    ),
    title: t.Optional(
      t.String({
        example: 'Invoice for taxi',
        description:
          'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
      }),
    ),
  }),
  getUsersByIdBudgetParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdBudgetQuery: t.Object({ roll_up: t.Optional(t.Boolean()) }),
  getUsersByIdBudgetResponse200: t.Array(BudgetAnalysisPackageSchema),
  getUsersByIdBudget_summaryParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdBudget_summaryQuery: t.Object({
    period: t.UnionEnum(['weeks', 'months', 'years', 'event'], { default: undefined }),
    interval: t.Integer({ maximum: 9007199254740991 }),
    start_date: t.String(),
    end_date: t.String(),
  }),
  getUsersByIdBudget_summaryResponse200: t.Array(BudgetAnalysisPackageSchema),
  getUsersByIdCategoriesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdCategoriesResponse200: t.Array(CategorySchema),
  postUsersByIdCategoriesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postUsersByIdCategoriesBody: t.Object({
    colour: t.Optional(
      t.String({ example: '#e0e7ff', description: 'A CSS-style hex colour for the category.' }),
    ),
    is_bill: t.Optional(
      t.Boolean({ example: true, description: 'Set the category as a bill category.' }),
    ),
    is_transfer: t.Optional(
      t.Boolean({ example: false, description: 'Set the category as a transfer category.' }),
    ),
    parent_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description: 'The unique identifier of a category to be the parent of this category.',
      }),
    ),
    refund_behaviour: t.Optional(
      t.Union([
        t.Union([t.Literal('debits_are_deductions'), t.Literal('credits_are_refunds'), t.Null()], {
          example: 'credits_are_refunds',
          description: 'Set the refund behaviour of the category.',
        }),
        t.Null(),
      ]),
    ),
    roll_up: t.Optional(
      t.Boolean({
        example: false,
        description: 'Set the category to be rolled up into its parent category.',
      }),
    ),
    title: t.String({ example: 'Food', description: 'A title for the category.' }),
  }),
  getUsersByIdCategory_rulesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdCategory_rulesResponse200: t.Array(CategoryRuleSchema),
  getUsersByIdEventsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdEventsQuery: t.Object({ start_date: t.String(), end_date: t.String() }),
  getUsersByIdEventsResponse200: t.Array(EventSchema),
  deleteUsersByIdForecast_cacheParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdInstitutionsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdInstitutionsResponse200: t.Array(InstitutionSchema),
  postUsersByIdInstitutionsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  postUsersByIdInstitutionsBody: t.Object({
    currency_code: t.String({
      example: 'NZD',
      description: 'A currency code for the institution.',
    }),
    title: t.String({ example: 'Bank of Foo', description: 'A title for the institution.' }),
  }),
  getUsersByIdLabelsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdLabelsResponse200: t.Array(t.String()),
  getUsersByIdSaved_searchesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdSaved_searchesResponse200: t.Array(SavedSearchSchema),
  getUsersByIdTransaction_accountsParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersByIdTransaction_accountsResponse200: t.Array(TransactionAccountSchema),
  getUsersByIdTransactionsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdTransactionsQuery: t.Object({
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    updated_since: t.Optional(t.String()),
    uncategorised: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    type: t.Optional(t.UnionEnum(['debit', 'credit'], { default: undefined })),
    needs_review: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUsersByIdTransactionsResponse200: t.Array(TransactionSchema),
  getUsersByIdTrend_analysisParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByIdTrend_analysisQuery: t.Object({
    period: t.UnionEnum(['weeks', 'months', 'years', 'event'], { default: undefined }),
    interval: t.Integer({ maximum: 9007199254740991 }),
    start_date: t.String(),
    end_date: t.String(),
    categories: t.String(),
    scenarios: t.String(),
  }),
  getUsersByIdTrend_analysisResponse200: t.Array(BudgetAnalysisPackageSchema),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
