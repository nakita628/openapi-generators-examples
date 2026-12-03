import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
  UserSchema,
  _400Response,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const usersHandler = new Hono()
  .get(
    '/users/:id',
    describeRoute({
      description:
        'Gets a user by ID. You must be authorised as the target user in order to make this request.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get user',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    describeRoute({
      description:
        'Updates the user by their ID. You must be authorised as the target user in order to make this request.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update user',
      tags: ['Users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          always_show_base_currency: Type.Optional(
            Type.Boolean({
              description:
                'Whether the user wishes to have all monetary values converted to their base currency.',
              examples: [true],
            }),
          ),
          base_currency_code: Type.Optional(
            Type.String({
              description: 'A new base currency code for the user.',
              examples: ['nzd'],
            }),
          ),
          beta_user: Type.Optional(
            Type.Boolean({
              description: 'Whether the user is a beta user, and wishes to try out new features.',
              examples: [true],
            }),
          ),
          email: Type.Optional(
            Type.String({
              description: 'A new email address for the user.',
              examples: ['foo@bar.com'],
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'A new name for the user.', examples: ['John Appleseed'] }),
          ),
          time_zone: Type.Optional(
            Type.String({ description: 'A new time zone for the user.', examples: ['Auckland'] }),
          ),
          week_start_day: Type.Optional(
            Type.Integer({
              description:
                'The day of the week the user wishes their calendars to start on. A number between 0 and 6, where 0 is Sunday and 6 is Saturday.',
              examples: [1],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/accounts',
    describeRoute({
      description: 'Lists all accounts belonging to the user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AccountSchema))) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List accounts in user',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/accounts',
    describeRoute({
      description:
        'Updates the display order of accounts belonging to the user, by accepting an array of accounts in their new display order.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AccountSchema))) },
          },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Update the display order of accounts in user',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accounts: Type.Array(AccountSchema, {
            description: 'List the account objects in their new display order.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/accounts',
    describeRoute({
      description: 'Creates and returns an account belonging to the user by their ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create an account in user',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currency_code: Type.String({
            description: 'A currency code for the account.',
            examples: ['NZD'],
          }),
          institution_id: Type.Integer({
            description: 'The ID of the institution to create this account in.',
            examples: [42],
          }),
          title: Type.String({ description: 'A title for the account.', examples: ['Foo'] }),
          type: Type.Union(
            [
              Type.Literal('bank'),
              Type.Literal('credits'),
              Type.Literal('cash'),
              Type.Literal('loans'),
              Type.Literal('mortgage'),
              Type.Literal('stocks'),
              Type.Literal('vehicle'),
              Type.Literal('property'),
              Type.Literal('insurance'),
              Type.Literal('other_asset'),
              Type.Literal('other_liability'),
            ],
            { description: 'The type of the account.', examples: ['bank'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/attachments',
    describeRoute({
      description: 'Lists attachments belonging to a user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AttachmentSchema))),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Lists attachments in user',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          unassigned: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/attachments',
    describeRoute({
      description: 'Creates an attachment belonging to the user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AttachmentSchema)) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create attachment in user',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          file_data: Type.Optional(
            Type.String({
              description:
                'The base64-encoded contents of the source file. The supported file types are png, jpg, pdf, xls, xlsx, doc, docx.',
            }),
          ),
          file_name: Type.Optional(
            Type.String({
              description: 'The file name of the attachment.',
              examples: ['taxi.png'],
            }),
          ),
          title: Type.Optional(
            Type.String({
              description:
                'The title of the attachment. If the title is blank or not provided, the title will derived from the file name.',
              examples: ['Invoice for taxi'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/budget',
    describeRoute({
      description:
        "Lists the user's budget, consisting of one or more budget analysis packages, one per category. Akin to the list on the Budget page in PocketSmith.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BudgetAnalysisPackageSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List budget for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          roll_up: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/budget_summary',
    describeRoute({
      description:
        "Get the user's budget summary, containing an expense and income analysis for all categories (excluding transfer categories) for the given period and date range. Akin to the overall budget shown on the Budget page in PocketSmith.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BudgetAnalysisPackageSchema))),
            },
          },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get budget summary for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('weeks'),
            Type.Literal('months'),
            Type.Literal('years'),
            Type.Literal('event'),
          ]),
          interval: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_date: Type.String(),
          end_date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/categories',
    describeRoute({
      description: 'Lists all categories belonging to a user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List categories in user',
      tags: ['Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/categories',
    describeRoute({
      description: 'Creates a category belonging to the user by their ID.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CategorySchema)) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create category in user',
      tags: ['Categories'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          colour: Type.Optional(
            Type.String({
              description: 'A CSS-style hex colour for the category.',
              examples: ['#e0e7ff'],
            }),
          ),
          is_bill: Type.Optional(
            Type.Boolean({ description: 'Set the category as a bill category.', examples: [true] }),
          ),
          is_transfer: Type.Optional(
            Type.Boolean({
              description: 'Set the category as a transfer category.',
              examples: [false],
            }),
          ),
          parent_id: Type.Optional(
            Type.Integer({
              description: 'The unique identifier of a category to be the parent of this category.',
              examples: [42],
            }),
          ),
          refund_behaviour: Type.Optional(
            Type.Union([
              Type.Union(
                [Type.Literal('debits_are_deductions'), Type.Literal('credits_are_refunds')],
                {
                  description: 'Set the refund behaviour of the category.',
                  examples: ['credits_are_refunds'],
                },
              ),
              Type.Null(),
            ]),
          ),
          roll_up: Type.Optional(
            Type.Boolean({
              description: 'Set the category to be rolled up into its parent category.',
              examples: [false],
            }),
          ),
          title: Type.String({ description: 'A title for the category.', examples: ['Food'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/category_rules',
    describeRoute({
      description: 'Lists all category rules belonging to a user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategoryRuleSchema))),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List category rules in user',
      tags: ['Category Rules'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/events',
    describeRoute({
      description: 'Lists events belonging to a user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EventSchema))) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List events in user.',
      tags: ['Events'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ start_date: Type.String(), end_date: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/forecast_cache',
    describeRoute({
      description: "Delete the user's cached forecast by recalculating the forecast.",
      responses: { '204': { description: 'Success' }, '403': _403Response, '404': _404Response },
      summary: 'Delete forecast cache for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/institutions',
    describeRoute({
      description: 'Lists all the institutions belonging to the user.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InstitutionSchema))),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List institutions in user',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/institutions',
    describeRoute({
      description: 'Creates an institution belonging to a user.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstitutionSchema)) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Create institution in user',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currency_code: Type.String({
            description: 'A currency code for the institution.',
            examples: ['NZD'],
          }),
          title: Type.String({
            description: 'A title for the institution.',
            examples: ['Bank of Foo'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/labels',
    describeRoute({
      description: 'Lists labels belonging to a user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: ['craftbeer', 'bargains', 'gaming', 'Trip to Auckland'],
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List labels in user',
      tags: ['Labels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/saved_searches',
    describeRoute({
      description: 'Lists saved searches belonging to a user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SavedSearchSchema))),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List saved searches in user',
      tags: ['Saved Searches'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/transaction_accounts',
    describeRoute({
      description: 'List all transaction accounts belonging to a user.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TransactionAccountSchema))),
            },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List transaction accounts in user',
      tags: ['Transaction Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/transactions',
    describeRoute({
      description: 'Lists transactions belonging to a user by their ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TransactionSchema))),
            },
          },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List transactions in user',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(Type.String()),
          end_date: Type.Optional(Type.String()),
          updated_since: Type.Optional(Type.String()),
          uncategorised: Type.Optional(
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
          type: Type.Optional(Type.Union([Type.Literal('debit'), Type.Literal('credit')])),
          needs_review: Type.Optional(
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
          search: Type.Optional(Type.String()),
          page: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/trend_analysis',
    describeRoute({
      description:
        'Get an income and/or expense budget analysis for the given date range and period across any number of categories and scenarios. Akin to the Trends page in PocketSmith.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BudgetAnalysisPackageSchema))),
            },
          },
          description: 'Success',
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Get trend analysis for user',
      tags: ['Budgeting'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('weeks'),
            Type.Literal('months'),
            Type.Literal('years'),
            Type.Literal('event'),
          ]),
          interval: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          start_date: Type.String(),
          end_date: Type.String(),
          categories: Type.String(),
          scenarios: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
