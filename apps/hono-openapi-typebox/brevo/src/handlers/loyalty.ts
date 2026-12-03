import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorModelSchema,
  BalanceDefinitionSchema,
  BalanceLimitSchema,
  TransactionSchema,
  LoyaltyProgramSchema,
  RedeemSchema,
  RuleConditionResponseSchema,
  ValueResponseSchema,
  TierGroupSchema,
  TierSchema,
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

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    describeRoute({
      description: 'Returns Active Balances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      count: Type.Optional(
                        Type.Integer({ description: 'Total number of active balances.' }),
                      ),
                      loyaltyProgramId: Type.Optional(
                        Type.String({
                          format: 'uuid',
                          description: 'Unique identifier of the loyalty program.',
                        }),
                      ),
                      contactId: Type.Optional(
                        Type.Integer({ description: 'Unique identifier of the contact.' }),
                      ),
                      balanceDefinitionId: Type.Optional(
                        Type.String({
                          format: 'uuid',
                          description: 'Unique identifier of the balance definition.',
                        }),
                      ),
                      activeBalances: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                description: 'Unique identifier of the balance entry.',
                              }),
                            ),
                            amount: Type.Optional(
                              Type.Number({ description: 'Current balance amount.' }),
                            ),
                            createdAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp when the balance was created.',
                              }),
                            ),
                            expiresAt: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp when the balance expires (if applicable).',
                              }),
                            ),
                          }),
                          { description: 'List of active balances.' },
                        ),
                      ),
                    },
                    {
                      description:
                        'Active balance response for a specific contact and balance definition.',
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Successful retrieval of active balances',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'subscription not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Active Balances API',
      tags: ['Balance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortField: Type.Optional(Type.Literal('createdAt')),
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          contactId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          balanceDefinitionId: Type.String({ format: 'uuid' }),
          includeInternal: Type.Optional(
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
    '/loyalty/balance/programs/:pid/balance-definitions',
    describeRoute({
      description: 'Returns balance definition page',
      operationId: 'getBalanceDefinitionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(BalanceDefinitionSchema, {
                        description: 'list of balance definitions',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of balance definition page',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No content',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance definition list',
      tags: ['Balance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortField: Type.Optional(
            Type.Union(
              [Type.Literal('name'), Type.Literal('created_at'), Type.Literal('updated_at')],
              { default: 'updated_at' },
            ),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          version: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions',
    describeRoute({
      description: 'Creates balance definition and returns information',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceDefinitionSchema)) },
          },
          description: 'Successful creation of balance definition',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No content',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance definition',
      tags: ['Balance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            balanceAvailabilityDurationModifier: Type.Optional(
              Type.Union(
                [
                  Type.Literal('noModification'),
                  Type.Literal('startOfPeriod'),
                  Type.Literal('endOfPeriod'),
                ],
                { description: 'Defines when the balance expires within the selected duration.' },
              ),
            ),
            balanceAvailabilityDurationUnit: Type.Optional(
              Type.Union(
                [
                  Type.Literal('day'),
                  Type.Literal('week'),
                  Type.Literal('month'),
                  Type.Literal('year'),
                ],
                { description: 'Unit of time for balance validity.' },
              ),
            ),
            balanceAvailabilityDurationValue: Type.Optional(
              Type.Integer({ description: 'Number of time units before the balance expires.' }),
            ),
            balanceExpirationDate: Type.Optional(
              Type.String({
                format: 'date',
                description:
                  'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
              }),
            ),
            balanceOptionAmountOvertakingStrategy: Type.Optional(
              Type.Union([Type.Literal('strict'), Type.Literal('partial')], {
                description: 'Defines whether partial credit is allowed when reaching max balance.',
              }),
            ),
            balanceOptionCreditRounding: Type.Optional(
              Type.Union([Type.Literal('lower'), Type.Literal('upper'), Type.Literal('natural')], {
                description: 'Defines rounding strategy for credit transactions.',
              }),
            ),
            balanceOptionDebitRounding: Type.Optional(
              Type.Union([Type.Literal('lower'), Type.Literal('upper'), Type.Literal('natural')], {
                description: 'Defines rounding strategy for debit transactions.',
              }),
            ),
            description: Type.Optional(
              Type.String({
                maxLength: 256,
                description: 'Short description of the balance definition.',
              }),
            ),
            imageRef: Type.Optional(
              Type.String({ description: 'URL of an optional image reference.' }),
            ),
            maxAmount: Type.Optional(
              Type.Number({ description: 'Maximum allowable balance amount.' }),
            ),
            maxCreditAmountLimit: Type.Optional(
              Type.Number({ description: 'Maximum credit allowed per operation.' }),
            ),
            maxDebitAmountLimit: Type.Optional(
              Type.Number({ description: 'Maximum debit allowed per operation.' }),
            ),
            meta: Type.Optional(
              Type.Object(
                {
                  isInternal: Type.Optional(
                    Type.Boolean({
                      description: 'Indicates whether the balance definition is internal.',
                    }),
                  ),
                },
                {
                  description: 'Additional metadata for the balance definition.',
                  examples: [{ isInternal: true }],
                },
              ),
            ),
            minAmount: Type.Optional(
              Type.Number({ description: 'Minimum allowable balance amount.' }),
            ),
            name: Type.String({ maxLength: 128, description: 'Name of the balance definition.' }),
            unit: Type.Union(
              [
                Type.Literal('POINTS'),
                Type.Literal('EUR'),
                Type.Literal('USD'),
                Type.Literal('MXN'),
                Type.Literal('GBP'),
                Type.Literal('INR'),
                Type.Literal('CAD'),
                Type.Literal('SGD'),
                Type.Literal('RON'),
                Type.Literal('JPY'),
                Type.Literal('MYR'),
                Type.Literal('CLP'),
                Type.Literal('PEN'),
                Type.Literal('MAD'),
                Type.Literal('AUD'),
                Type.Literal('CHF'),
                Type.Literal('BRL'),
              ],
              { description: 'Unit of balance measurement.' },
            ),
          },
          {
            description:
              'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Returns balance definition',
      operationId: 'getBalanceDefinition',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceDefinitionSchema)) },
          },
          description: 'Successful retrieval of balance definition',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance definition',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          bdid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Updates Balance definition',
      operationId: 'updateBalanceDefinition',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceDefinitionSchema)) },
          },
          description: 'Successful update of balance definition',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: "balance definition doesn't exist",
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency Error',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update balance definition',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          bdid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            balanceAvailabilityDurationModifier: Type.Optional(
              Type.Union(
                [
                  Type.Literal('noModification'),
                  Type.Literal('startOfPeriod'),
                  Type.Literal('endOfPeriod'),
                ],
                { description: 'Defines when the balance expires within the selected duration.' },
              ),
            ),
            balanceAvailabilityDurationUnit: Type.Optional(
              Type.Union(
                [
                  Type.Literal('day'),
                  Type.Literal('week'),
                  Type.Literal('month'),
                  Type.Literal('year'),
                ],
                { description: 'Unit of time for balance validity.' },
              ),
            ),
            balanceAvailabilityDurationValue: Type.Optional(
              Type.Integer({ description: 'Number of time units before the balance expires.' }),
            ),
            balanceExpirationDate: Type.Optional(
              Type.String({
                description: 'Expiration date (`dd/mm` format) or empty if not applicable.',
              }),
            ),
            balanceOptionAmountOvertakingStrategy: Type.Optional(
              Type.Union([Type.Literal('strict'), Type.Literal('partial')], {
                description: 'Defines whether partial credit is allowed when reaching max balance.',
              }),
            ),
            balanceOptionCreditRounding: Type.Optional(
              Type.Union([Type.Literal('lower'), Type.Literal('upper'), Type.Literal('natural')], {
                description: 'Rounding strategy for credit transactions.',
              }),
            ),
            balanceOptionDebitRounding: Type.Optional(
              Type.Union([Type.Literal('lower'), Type.Literal('upper'), Type.Literal('natural')], {
                description: 'Rounding strategy for debit transactions.',
              }),
            ),
            description: Type.Optional(
              Type.String({
                maxLength: 256,
                description: 'Short description of the balance definition.',
              }),
            ),
            imageRef: Type.Optional(
              Type.String({ description: 'URL of an optional image reference.' }),
            ),
            maxAmount: Type.Optional(
              Type.Number({ description: 'Maximum allowable balance amount.' }),
            ),
            maxCreditAmountLimit: Type.Optional(
              Type.Number({ description: 'Maximum credit allowed per operation.' }),
            ),
            maxDebitAmountLimit: Type.Optional(
              Type.Number({ description: 'Maximum debit allowed per operation.' }),
            ),
            meta: Type.Optional(
              Type.Object(
                {
                  isInternal: Type.Optional(
                    Type.Boolean({
                      description: 'Indicates whether the balance definition is internal.',
                    }),
                  ),
                },
                {
                  description: 'Optional metadata for the balance definition.',
                  examples: [{ isInternal: true }],
                },
              ),
            ),
            minAmount: Type.Optional(
              Type.Number({ description: 'Minimum allowable balance amount.' }),
            ),
            name: Type.String({ maxLength: 128, description: 'Name of the balance definition.' }),
            unit: Type.Union(
              [
                Type.Literal('POINTS'),
                Type.Literal('EUR'),
                Type.Literal('USD'),
                Type.Literal('MXN'),
                Type.Literal('GBP'),
                Type.Literal('INR'),
                Type.Literal('CAD'),
                Type.Literal('SGD'),
                Type.Literal('RON'),
                Type.Literal('JPY'),
                Type.Literal('MYR'),
                Type.Literal('CLP'),
                Type.Literal('PEN'),
                Type.Literal('MAD'),
                Type.Literal('AUD'),
                Type.Literal('CHF'),
                Type.Literal('BRL'),
              ],
              { description: 'Unit of balance measurement.' },
            ),
          },
          {
            description:
              'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Delete Balance definition',
      operationId: 'deleteBalanceDefinition',
      responses: {
        '204': { description: 'Successful deletion of balance definition' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete balance definition',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          bdid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    describeRoute({
      description: 'Creates balance limit and sends the created UUID along with the data',
      operationId: 'createBalanceLimit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceLimitSchema)) },
          },
          description: 'Successful creation of balance limit',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency Error',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance limits',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          bdid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            constraintType: Type.Union([Type.Literal('transaction'), Type.Literal('amount')], {
              description: 'Defines whether the limit applies to transaction count or amount.',
            }),
            durationUnit: Type.Union(
              [
                Type.Literal('day'),
                Type.Literal('week'),
                Type.Literal('month'),
                Type.Literal('year'),
              ],
              { description: 'Unit of time for which the limit is applicable.' },
            ),
            durationValue: Type.Integer({
              description: 'Number of time units for the balance limit.',
            }),
            slidingSchedule: Type.Optional(
              Type.Boolean({
                description: 'Determines if the limit resets on a rolling schedule.',
              }),
            ),
            transactionType: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
              description: 'Specifies whether the limit applies to credit or debit transactions.',
            }),
            value: Type.Integer({
              description: 'Maximum allowed value for the specified constraint type.',
            }),
          },
          { description: 'Payload for setting transaction or amount-based limits on a balance.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Fetches balance limits and send the created UUID along with the data',
      operationId: 'getBalanceLimit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceLimitSchema)) },
          },
          description: 'Successful retrieval of balance limit',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'balance limit not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance limits',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          bdid: Type.String({ format: 'uuid' }),
          blid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Updates balance limit',
      operationId: 'updateBalanceLimit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceLimitSchema)) },
          },
          description: 'Successful update of balance limit',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Updates balance limit',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          bdid: Type.String({ format: 'uuid' }),
          blid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            constraintType: Type.Union([Type.Literal('transaction'), Type.Literal('amount')], {
              description: 'Defines whether the limit applies to transaction count or amount.',
            }),
            durationUnit: Type.Union(
              [
                Type.Literal('day'),
                Type.Literal('week'),
                Type.Literal('month'),
                Type.Literal('year'),
              ],
              { description: 'Unit of time for which the limit is applicable.' },
            ),
            durationValue: Type.Integer({
              description: 'Number of time units for the balance limit.',
            }),
            slidingSchedule: Type.Optional(
              Type.Boolean({
                description: 'Determines if the limit resets on a rolling schedule.',
              }),
            ),
            transactionType: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
              description: 'Specifies whether the limit applies to credit or debit transactions.',
            }),
            value: Type.Integer({
              description: 'Maximum allowed value for the specified constraint type.',
            }),
          },
          {
            description:
              'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Delete balance limit',
      operationId: 'deleteBalanceLimit',
      responses: {
        '204': { description: 'Successful deletion of balance definition' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete balance limit',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          bdid: Type.String({ format: 'uuid' }),
          blid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/contact-balances',
    describeRoute({
      description:
        'Returns contact balances for a given balance definition across all subscriptions.',
      operationId: 'getContactBalances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    balanceDefinitionId: Type.Optional(Type.String()),
                    balances: Type.Optional(
                      Type.Array(
                        Type.Object({
                          contactId: Type.Optional(Type.Integer()),
                          loyaltySubscriptionId: Type.Optional(Type.String()),
                          updatedAt: Type.Optional(Type.String()),
                          value: Type.Optional(Type.Number()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    loyaltyProgramId: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of contact balance',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'subscription data not found for some contacts',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance list',
      tags: ['Balance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeInternal: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          sortField: Type.Optional(Type.Union([Type.Literal('updatedAt'), Type.Literal('value')])),
          balanceDefinitionId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/create-order',
    describeRoute({
      description: 'Returns created order',
      operationId: 'createBalanceOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      amount: Type.Number({ description: 'Order amount (must not be zero).' }),
                      balanceDefinitionId: Type.Optional(
                        Type.String({
                          description:
                            'Optional unique identifier (UUID) of the associated balance definition.',
                        }),
                      ),
                      contactId: Type.Integer({
                        minimum: 1,
                        description:
                          'Unique identifier of the contact placing the order (must be ≥ 1).',
                      }),
                      createdAt: Type.String({
                        description: 'RFC3339 timestamp indicating when the order was created.',
                      }),
                      dueAt: Type.String({
                        description:
                          'RFC3339 timestamp specifying when the order is due in the future.',
                      }),
                      expiresAt: Type.Optional(
                        Type.String({
                          description:
                            'Optional RFC3339 timestamp defining order expiration in the future.',
                        }),
                      ),
                      id: Type.Optional(
                        Type.String({ description: 'Unique identifier for the balance order.' }),
                      ),
                      loyaltyProgramId: Type.String({
                        description:
                          'Unique identifier of the loyalty program associated with the order.',
                      }),
                      meta: Type.Optional(
                        Type.Any({ description: 'Optional metadata associated with the order.' }),
                      ),
                      processedAt: Type.Optional(
                        Type.String({
                          description:
                            'Optional RFC3339 timestamp indicating when the order was processed.',
                        }),
                      ),
                      transactionid: Type.Optional(
                        Type.String({
                          description: 'Optional reference to the associated transaction ID.',
                        }),
                      ),
                      updatedAt: Type.String({
                        description: 'RFC3339 timestamp indicating the last update to the order.',
                      }),
                    },
                    {
                      description:
                        'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Successful creation of order',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance order',
      tags: ['Balance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            amount: Type.Number({ description: 'Order amount (must be non-zero).' }),
            balanceDefinitionId: Type.String({
              description: 'Unique identifier (UUID) of the associated balance definition.',
            }),
            contactId: Type.Integer({
              minimum: 1,
              description: 'Unique identifier of the contact placing the order (must be ≥ 1).',
            }),
            dueAt: Type.String({
              description: 'RFC3339 timestamp specifying when the order is due.',
            }),
            expiresAt: Type.Optional(
              Type.String({ description: 'Optional RFC3339 timestamp defining order expiration.' }),
            ),
            meta: Type.Optional(
              Type.Any({ description: 'Optional metadata associated with the order.' }),
            ),
            source: Type.Union([Type.Literal('engine'), Type.Literal('user')], {
              description: 'Specifies the origin of the order.',
            }),
          },
          { description: 'Payload for creating an order linked to a balance definition.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    describeRoute({
      description: 'Returns subscription balances',
      operationId: 'getSubscriptionBalances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    loyaltyProgramId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier of the loyalty program.',
                      }),
                    ),
                    contactId: Type.Optional(
                      Type.Integer({ description: 'Unique identifier of the contact.' }),
                    ),
                    balance: Type.Optional(
                      Type.Array(
                        Type.Object({
                          balanceDefinitionId: Type.Optional(
                            Type.String({ format: 'uuid', description: 'Balance definition ID.' }),
                          ),
                          value: Type.Optional(
                            Type.Number({
                              description: 'Aggregate balance value for this definition.',
                            }),
                          ),
                        }),
                        { description: 'Aggregate balance per balance definition.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of contact balance',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get subscription balances',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ cid: Type.String(), pid: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeInternal: Type.Optional(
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
  .post(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    describeRoute({
      description: 'Creates a balance for a contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier for the balance.',
                      }),
                    ),
                    amount: Type.Optional(
                      Type.Number({ description: 'The current amount available in the balance.' }),
                    ),
                    loyaltyProgramId: Type.Optional(
                      Type.String({ format: 'uuid', description: 'Loyalty program ID.' }),
                    ),
                    organizationId: Type.Optional(
                      Type.Integer({ description: 'Organization ID.' }),
                    ),
                    contactId: Type.Optional(Type.Integer({ description: 'Contact ID.' })),
                    balanceDefinitionId: Type.Optional(
                      Type.String({ format: 'uuid', description: 'Balance definition ID.' }),
                    ),
                    createdAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp of when the balance was created.',
                      }),
                    ),
                    expiresAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Expiration timestamp of the balance.',
                      }),
                    ),
                    consumedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp of when the balance was last consumed.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful creation of balance',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No content',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create subscription balances',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), cid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            balanceDefinitionId: Type.String({
              description:
                'Unique identifier (UUID) of the balance definition associated with the new balance.',
            }),
          },
          {
            description:
              'Payload for creating a new balance linked to a specific balance definition.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/transaction-history',
    describeRoute({
      description: 'Returns transaction history',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      balanceDefinitionId: Type.Optional(
                        Type.String({
                          description: 'Unique identifier of the associated balance definition.',
                        }),
                      ),
                      contactId: Type.Optional(
                        Type.Integer({
                          description:
                            'Unique identifier of the contact related to the transactions.',
                        }),
                      ),
                      count: Type.Optional(
                        Type.Integer({
                          description: 'Total number of transactions in the history.',
                        }),
                      ),
                      loyaltyProgramId: Type.Optional(
                        Type.String({
                          description: 'Unique identifier of the associated loyalty program.',
                        }),
                      ),
                      transactionHistory: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              amount: Type.Optional(
                                Type.Number({ description: 'The transaction amount.' }),
                              ),
                              transactionType: Type.Optional(
                                Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
                                  description: 'The type of the transaction.',
                                }),
                              ),
                              balanceExpirationDate: Type.Optional(
                                Type.String({
                                  description:
                                    'Expiration date of the balance associated with this transaction.',
                                }),
                              ),
                              cancelledAt: Type.Optional(
                                Type.String({
                                  description:
                                    'Timestamp when the transaction was canceled, if applicable.',
                                }),
                              ),
                              completedAt: Type.Optional(
                                Type.String({
                                  description:
                                    'Timestamp when the transaction was successfully completed.',
                                }),
                              ),
                              createdAt: Type.Optional(
                                Type.String({
                                  description: 'Timestamp when the transaction was initiated.',
                                }),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  description: 'Unique identifier of the transaction.',
                                }),
                              ),
                              meta: Type.Optional(
                                Type.Any({
                                  description: 'Optional metadata associated with the transaction.',
                                }),
                              ),
                              rejectReason: Type.Optional(
                                Type.String({
                                  description:
                                    'Reason for rejection, if the transaction was declined.',
                                }),
                              ),
                              rejectedAt: Type.Optional(
                                Type.String({
                                  description: 'Timestamp when the transaction was rejected.',
                                }),
                              ),
                              status: Type.Optional(
                                Type.String({
                                  description:
                                    'Current status of the transaction (e.g., pending, completed, rejected).',
                                }),
                              ),
                            },
                            {
                              description:
                                'Represents a record of a past transaction, including status and key timestamps.',
                            },
                          ),
                          { description: 'List of past transactions associated with the balance.' },
                        ),
                      ),
                    },
                    {
                      description:
                        'Response containing transaction history details for a specific balance and contact.',
                    },
                  ),
                ),
              ),
            },
          },
          description: 'Successful retrieval of transaction history',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'subscription not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Transaction History API',
      tags: ['Balance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortField: Type.Optional(Type.Literal('createdAt', { default: 'createdAt' })),
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          contactId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          balanceDefinitionId: Type.String({ format: 'uuid' }),
          status: Type.Optional(
            Type.Union([
              Type.Literal('draft'),
              Type.Literal('completed'),
              Type.Literal('rejected'),
              Type.Literal('cancelled'),
              Type.Literal('expired'),
            ]),
          ),
          transactionType: Type.Optional(
            Type.Union([Type.Literal('credit'), Type.Literal('debit')]),
          ),
          loyaltySubscriptionId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions',
    describeRoute({
      description: 'Creates new transaction and returns information',
      operationId: 'beginTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction created successfully',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Transaction not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create new transaction',
      tags: ['Balance'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            amount: Type.Number({
              description:
                'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
            }),
            transactionType: Type.Optional(
              Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
                description:
                  'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
              }),
            ),
            balanceDefinitionId: Type.String({
              format: 'uuid',
              description: 'Unique identifier (UUID) of the associated balance definition.',
            }),
            contactId: Type.Optional(
              Type.Integer({
                minimum: 1,
                description:
                  'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
              }),
            ),
            LoyaltySubscriptionId: Type.Optional(
              Type.String({
                description:
                  'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
              }),
            ),
            meta: Type.Optional(
              Type.Any({ description: 'Optional metadata associated with the transaction.' }),
            ),
            ttl: Type.Optional(
              Type.Integer({
                minimum: 10,
                description:
                  'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
              }),
            ),
            eventTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
              }),
            ),
            autoComplete: Type.Optional(
              Type.Boolean({
                description: 'Whether the transaction should be automatically completed.',
              }),
            ),
            balanceExpiryInMinutes: Type.Optional(
              Type.Integer({
                minimum: 1,
                description:
                  'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
              }),
            ),
          },
          {
            description:
              'Payload for creating a transaction, specifying balance details and optional expiration.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/cancel',
    describeRoute({
      description: 'Cancels transaction',
      operationId: 'cancelTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction information',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'transaction not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Cancel transaction',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/complete',
    describeRoute({
      description: 'Completes transaction',
      operationId: 'completeTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction information',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'transaction not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Complete transaction',
      tags: ['Balance'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs',
    describeRoute({
      description: 'Returns list of loyalty programs',
      operationId: 'getLPList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(LoyaltyProgramSchema, { description: 'Loyalty Program list' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Loyalty Program page',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Invalid `sort_field` parameter value.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get loyalty program list',
      tags: ['Program'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
          sort_field: Type.Optional(
            Type.Union([
              Type.Literal('name'),
              Type.Literal('created_at'),
              Type.Literal('updated_at'),
            ]),
          ),
          sort: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs',
    describeRoute({
      description: 'Creates loyalty program',
      operationId: 'createNewLP',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoyaltyProgramSchema)) },
          },
          description: 'Successfully created loyalty program.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create loyalty program',
      tags: ['Program'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Optional description of the loyalty program (max 256 chars).',
            }),
          ),
          documentId: Type.Optional(Type.String({ description: 'Optional unique document ID.' })),
          meta: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'Optional metadata related to the loyalty program.',
            }),
          ),
          name: Type.String({
            maxLength: 128,
            description: 'Required name of the loyalty program (max 128 chars).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Returns loyalty program',
      operationId: 'getLoyaltyProgramInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoyaltyProgramSchema)) },
          },
          description: 'Successfully retrieved loyalty program.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get loyalty program Info',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Updates loyalty program',
      operationId: 'updateLoyaltyProgram',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoyaltyProgramSchema)) },
          },
          description: 'Successfully updated loyalty program.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Update loyalty program',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'Loyalty Program description' })),
          meta: Type.Optional(Type.Object({}, { description: 'Loyalty Program meta data' })),
          name: Type.String({ description: 'Loyalty Program name' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Deletes Loyalty Program',
      operationId: 'deleteLoyaltyProgram',
      responses: {
        '204': { description: 'Successfully deleted loyalty program.' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete Loyalty Program',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Partially updates loyalty program',
      operationId: 'partiallyUpdateLoyaltyProgram',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoyaltyProgramSchema)) },
          },
          description: 'Successfully updated loyalty program.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Partially update loyalty program',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String({ description: 'Loyalty Program description' })),
          meta: Type.Optional(Type.Object({}, { description: 'Loyalty Program meta data' })),
          name: Type.Optional(Type.String({ description: 'Loyalty Program name' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid/account-info',
    describeRoute({
      description:
        'Get Information of balances, tiers, rewards and subscription members for a subscription',
      operationId: 'getParameterSubscriptionInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    balance: Type.Optional(
                      Type.Object({
                        balances: Type.Optional(
                          Type.Array(
                            Type.Object({
                              balanceDefinitionId: Type.Optional(
                                Type.String({
                                  description: 'Unique identifier for the balance definition).',
                                }),
                              ),
                              balanceDefinitionName: Type.Optional(
                                Type.String({ description: 'Name of the balance definition.' }),
                              ),
                              value: Type.Optional(
                                Type.Number({ description: 'The amount of the balance.' }),
                              ),
                            }),
                            { description: 'List of balance details associated with the contact.' },
                          ),
                        ),
                        contactId: Type.Optional(
                          Type.Integer({ description: 'Unique identifier of the contact.' }),
                        ),
                        loyaltyProgramId: Type.Optional(
                          Type.String({ description: 'Unique identifier of the loyalty program.' }),
                        ),
                      }),
                    ),
                    loyaltyProgramName: Type.Optional(
                      Type.String({ description: 'Name of the loyalty program.' }),
                    ),
                    members: Type.Optional(
                      Type.Array(
                        Type.Object({
                          createdAt: Type.Optional(
                            Type.String({ description: 'Timestamp when the member was created.' }),
                          ),
                          memberContactId: Type.Optional(
                            Type.Integer({ description: 'Unique identifier of the member.' }),
                          ),
                          updatedAt: Type.Optional(
                            Type.String({
                              description: 'Timestamp when the member was last updated.',
                            }),
                          ),
                        }),
                        { description: 'List of members associated with the subscription.' },
                      ),
                    ),
                    membership: Type.Optional(
                      Type.Object(
                        {
                          createdAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp when the subscription was created.',
                            }),
                          ),
                          loyaltySubscriptionId: Type.Optional(
                            Type.String({
                              description: 'Unique identifier of the loyalty subscription.',
                            }),
                          ),
                          updatedAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp when the subscription was last updated.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
                        },
                      ),
                    ),
                    reward: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.Optional(
                            Type.String({ description: 'Reward code assigned to the contact.' }),
                          ),
                          contactId: Type.Optional(
                            Type.Integer({ description: 'Unique identifier of the contact.' }),
                          ),
                          createdAt: Type.Optional(
                            Type.String({ description: 'Timestamp when the reward was created.' }),
                          ),
                          expirationDate: Type.Optional(
                            Type.String({ description: 'Expiration date of the reward.' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier of the reward.' }),
                          ),
                          loyaltyProgramId: Type.Optional(
                            Type.String({
                              description: 'Unique identifier of the loyalty program.',
                            }),
                          ),
                          meta: Type.Optional(
                            Type.Record(Type.String(), Type.Any(), {
                              description: 'Additional metadata related to the reward.',
                            }),
                          ),
                          publicDescription: Type.Optional(
                            Type.String({
                              description:
                                'Customer-facing description of the reward, as configured on the reward definition.',
                            }),
                          ),
                          rewardId: Type.Optional(
                            Type.String({
                              description: 'Unique identifier of the reward definition.',
                            }),
                          ),
                          rewardName: Type.Optional(
                            Type.String({
                              description:
                                'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
                            }),
                          ),
                          unit: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('PERCENT'),
                                Type.Literal('EUR'),
                                Type.Literal('USD'),
                                Type.Literal('MXN'),
                                Type.Literal('GBP'),
                                Type.Literal('INR'),
                                Type.Literal('CAD'),
                                Type.Literal('SGD'),
                                Type.Literal('RON'),
                                Type.Literal('JPY'),
                                Type.Literal('MYR'),
                                Type.Literal('CLP'),
                                Type.Literal('PEN'),
                                Type.Literal('MAD'),
                                Type.Literal('AUD'),
                                Type.Literal('CHF'),
                                Type.Literal('BRL'),
                              ],
                              {
                                description:
                                  "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
                              },
                            ),
                          ),
                          updatedAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp when the reward was last updated.',
                            }),
                          ),
                          validFrom: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Date from which the voucher becomes valid.',
                            }),
                          ),
                          value: Type.Optional(
                            Type.Number({
                              description:
                                "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
                            }),
                          ),
                        }),
                        { description: 'List of rewards associated with the subscription.' },
                      ),
                    ),
                    tier: Type.Optional(
                      Type.Array(
                        Type.Object({
                          contactId: Type.Optional(
                            Type.Integer({ description: 'Unique identifier of the contact.' }),
                          ),
                          createdAt: Type.Optional(
                            Type.String({ description: 'Timestamp when the tier was assigned.' }),
                          ),
                          groupId: Type.Optional(
                            Type.String({
                              description:
                                'Unique identifier of the group associated with the tier.',
                            }),
                          ),
                          groupName: Type.Optional(
                            Type.String({
                              description: 'Name of the group associated with the tier.',
                            }),
                          ),
                          loyaltyProgramId: Type.Optional(
                            Type.String({
                              description: 'Unique identifier of the loyalty program.',
                            }),
                          ),
                          meta: Type.Optional(
                            Type.Record(Type.String(), Type.Any(), {
                              description: 'Additional metadata related to the tier.',
                            }),
                          ),
                          tierId: Type.Optional(
                            Type.String({ description: 'Unique identifier of the tier.' }),
                          ),
                          tierName: Type.Optional(
                            Type.String({ description: 'Name of the tier.' }),
                          ),
                          updatedAt: Type.Optional(
                            Type.String({
                              description: 'Timestamp when the tier was last updated',
                            }),
                          ),
                        }),
                        { description: 'List of tier assignments for the subscription.' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully retrieved subscription info.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Either `contactId` or `loyaltySubscriptionId` is invalid.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get Subscription Data',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          contactId: Type.Optional(Type.String()),
          params: Type.Optional(Type.String()),
          loyaltySubscriptionId: Type.Optional(Type.String()),
          includeInternal: Type.Optional(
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
  .delete(
    '/loyalty/config/programs/:pid/contact/:cid',
    describeRoute({
      description: 'Delete subscription for a contact',
      operationId: 'deleteContactSubscription',
      responses: {
        '204': { description: 'Successfully deleted subscription.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Invalid loyalty program or contact ID.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Subscription not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot delete subscription.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete subscription',
      tags: ['Program'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          cid: Codec(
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
    '/loyalty/config/programs/:pid/publish',
    describeRoute({
      description: 'Publishes loyalty program',
      operationId: 'publishLoyaltyProgram',
      responses: {
        '200': { description: 'Successfully published loyalty program.' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Publish loyalty program',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    describeRoute({
      description: 'Add member to a subscription',
      operationId: 'subscribeMemberToASubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    organizationId: Type.Optional(
                      Type.Integer({ description: 'Unique identifier of the organization.' }),
                    ),
                    ownerContactId: Type.Optional(
                      Type.Integer({ description: 'Unique identifier of the subscription owner.' }),
                    ),
                    memberContactIds: Type.Optional(
                      Type.Array(Type.Integer(), {
                        description: 'List of unique member contact IDs.',
                      }),
                    ),
                    createdAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp when the subscription member was created.',
                      }),
                    ),
                    updatedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp when the subscription member was last updated.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully added subscription member.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot validate loyalty program and organization ID.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Owner contact cannot be added as a member.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create subscription member',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          contactId: Type.Optional(
            Type.Integer({
              description:
                'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
            }),
          ),
          loyaltySubscriptionId: Type.Optional(
            Type.String({
              maxLength: 64,
              description: 'Required if ContactId is not provided, max length 64',
            }),
          ),
          memberContactIds: Type.Array(Type.Integer(), {
            minItems: 1,
            description: 'Required, each item must be greater than or equal to 1',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/subscription-members',
    describeRoute({
      description: 'Deletes member from a subscription',
      operationId: 'deleteContactMembers',
      responses: {
        '204': { description: 'Successfully deleted subscription member.' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Missing `memberContactIds` parameter.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Contact subscription not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete subscription member',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator('query', toStandardSchemaV1(Type.Object({ memberContactIds: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    describeRoute({
      description: 'Subscribes to a loyalty program',
      operationId: 'subscribeToLoyaltyProgram',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    organizationId: Type.Optional(
                      Type.Integer({ description: 'Unique identifier of the organization.' }),
                    ),
                    loyaltyProgramId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier of the loyalty program.',
                      }),
                    ),
                    versionId: Type.Optional(
                      Type.Integer({ description: 'Version number of the subscription.' }),
                    ),
                    contactId: Type.Optional(
                      Type.Integer({ description: 'Unique identifier of the contact.' }),
                    ),
                    loyaltySubscriptionId: Type.Optional(
                      Type.String({ description: 'Unique identifier of the subscription.' }),
                    ),
                    meta: Type.Optional(
                      Type.Record(Type.String(), Type.Any(), {
                        description: 'Metadata associated with the subscription.',
                      }),
                    ),
                    createdAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp when the subscription was created.',
                      }),
                    ),
                    updatedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp when the subscription was last updated.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully created subscription.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty subscription ID is already assigned to a contact.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Invalid contact ID.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create subscription',
      tags: ['Program'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          contactId: Type.Integer({
            minimum: 1,
            description: 'Required contact ID; must be greater than 0.',
          }),
          loyaltySubscriptionId: Type.Optional(
            Type.String({
              maxLength: 64,
              description: 'Optional subscription ID (max length 64).',
            }),
          ),
          creationDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
            }),
          ),
          meta: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'Optional metadata associated with the subscription.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count',
    describeRoute({
      description: 'Get code count',
      operationId: 'getCodeCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(Type.Integer({ description: 'Number of codes' })),
                  }),
                ),
              ),
            },
          },
          description: 'Code count successfully fetched',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get code count',
      tags: ['Reward'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          cpid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/offers',
    describeRoute({
      description: 'Returns a reward page',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          createdAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp for when this reward was created',
                            }),
                          ),
                          endDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp for when this reward attribution ended',
                            }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Unique identifier for the reward',
                            }),
                          ),
                          loyaltyProgramId: Type.Optional(
                            Type.String({
                              format: 'uuid',
                              description: 'Loyalty Program to which current reward is associated',
                            }),
                          ),
                          name: Type.Optional(Type.String({ description: 'Name of the reward' })),
                          publicImage: Type.Optional(
                            Type.String({ description: 'Public image of the reward' }),
                          ),
                          startDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp for when this reward attribution started',
                            }),
                          ),
                          state: Type.Optional(Type.String({ description: 'State of the reward' })),
                          updatedAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp for when this reward attribution was updated',
                            }),
                          ),
                        }),
                        { description: 'Items for the current reward' },
                      ),
                    ),
                    totalCount: Type.Optional(
                      Type.Integer({
                        description: 'Count of the associated parameter in current reward',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Reward list successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Reward Page API',
      tags: ['Reward'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(Type.String({ default: 'all' })),
          version: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/offers',
    describeRoute({
      description: 'Creates a new reward in the loyalty program.',
      operationId: 'createReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier for the reward',
                      }),
                    ),
                    loyaltyProgramId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Loyalty program to which the reward belongs',
                      }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the reward' })),
                    publicDescription: Type.Optional(
                      Type.String({ description: 'Public description of the reward' }),
                    ),
                    publicImage: Type.Optional(
                      Type.String({ description: 'Public image URL of the reward' }),
                    ),
                    publicName: Type.Optional(
                      Type.String({ description: 'Public name of the reward' }),
                    ),
                    createdAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp when the reward was created',
                      }),
                    ),
                    updatedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp when the reward was last updated',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Reward successfully created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a reward',
      tags: ['Reward'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ maxLength: 128, description: 'Internal name of the reward' }),
          publicDescription: Type.Optional(
            Type.String({ maxLength: 500, description: 'Public facing description of the reward' }),
          ),
          publicImage: Type.Optional(
            Type.String({ format: 'uri', description: 'URL of the public image for the reward' }),
          ),
          publicName: Type.Optional(
            Type.String({ maxLength: 128, description: 'Public facing name of the reward' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/attribute',
    describeRoute({
      description: 'Create a voucher and attribute it to a specific membership.',
      operationId: 'createVoucher',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.String({ description: 'Generated code' })),
                    consumedAt: Type.Optional(
                      Type.String({ description: 'Timestamp for when this reward was consumed' }),
                    ),
                    contactId: Type.Optional(
                      Type.Integer({ description: 'Id of the contact that attributed the reward' }),
                    ),
                    createdAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp for when this reward was created',
                      }),
                    ),
                    expirationDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Expiration date of the reward',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ format: 'uuid', description: 'Unique identifier' }),
                    ),
                    loyaltyProgramId: Type.Optional(
                      Type.String({
                        description: 'Loyalty Program Id to which attributed reward belongs',
                      }),
                    ),
                    meta: Type.Optional(
                      Type.Record(Type.String(), Type.Any(), {
                        description: 'Additional data to define the reward',
                      }),
                    ),
                    rewardId: Type.Optional(
                      Type.String({ description: 'Unique identifier for the reward' }),
                    ),
                    updatedAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp for when this reward was updated',
                      }),
                    ),
                    value: Type.Optional(
                      Type.Number({ description: 'Value of the selected reward config' }),
                    ),
                    validFrom: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Date from which the voucher becomes valid',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Voucher successfully created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a voucher',
      tags: ['Reward'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Optional(
            Type.String({
              maxLength: 128,
              description: 'Code generated to attribute reward to a contact',
            }),
          ),
          contactId: Type.Optional(
            Type.Integer({ minimum: 1, description: 'Contact to attribute the reward' }),
          ),
          expirationDate: Type.Optional(Type.String({ description: 'Reward expiration date' })),
          loyaltySubscriptionId: Type.Optional(
            Type.String({ description: 'One of contactId or loyaltySubscriptionId is required' }),
          ),
          meta: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'Offer meta information (key/value object)',
            }),
          ),
          rewardId: Type.String({ format: 'uuid', description: 'Reward id' }),
          value: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 99999999.99,
              description: 'Value of the selected reward config',
            }),
          ),
          validFrom: Type.Optional(
            Type.String({
              description:
                "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem',
    describeRoute({
      description: 'Creates a request to redeem a voucher.',
      operationId: 'redeemVoucher',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RedeemSchema)) } },
          description: 'Redeem request successfully created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Precondition Failed',
        },
        '417': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Expectation Failed',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create redeem voucher request',
      tags: ['Reward'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          attributedRewardId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Unique identifier for the attributed reward',
            }),
          ),
          code: Type.Optional(Type.String({ description: 'Redemption code for the reward' })),
          contactId: Type.Optional(
            Type.Integer({ minimum: 1, description: 'Unique identifier for the contact' }),
          ),
          loyaltySubscriptionId: Type.Optional(
            Type.String({ description: 'Identifier for the loyalty subscription' }),
          ),
          meta: Type.Optional(
            Type.Record(Type.String(), Type.Any(), {
              description: 'Additional metadata associated with the redeem request',
            }),
          ),
          order: Type.Optional(
            Type.Object({
              amount: Type.Optional(Type.Number({ description: 'Total amount of the order' })),
              billing: Type.Optional(
                Type.Object({
                  address: Type.Optional(Type.String({ description: 'Address of the user' })),
                  city: Type.Optional(Type.String({ description: 'City of the user' })),
                  countryCode: Type.Optional(
                    Type.String({ description: 'Country code of the user' }),
                  ),
                  paymentMethod: Type.Optional(
                    Type.String({ description: 'Payment method opted by the user' }),
                  ),
                  phone: Type.Optional(Type.Integer({ description: 'Phone number of the user' })),
                  postCode: Type.Optional(
                    Type.Integer({ description: "Postal Code of user's location" }),
                  ),
                  region: Type.Optional(Type.String({ description: 'Region where user resides' })),
                }),
              ),
              contact_id: Type.Optional(
                Type.Integer({ description: 'Unique identifier for the contact' }),
              ),
              coupons: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'List of coupon codes applied to the order',
                }),
              ),
              createdAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Timestamp when the order was created',
                }),
              ),
              email: Type.Optional(
                Type.String({
                  format: 'email',
                  description: 'Email address associated with the order',
                }),
              ),
              id: Type.Optional(Type.String({ description: 'Unique identifier for the order' })),
              identifiers: Type.Optional(
                Type.Object({
                  ext_id: Type.Optional(
                    Type.String({ description: 'External identifier for the order' }),
                  ),
                  loyalty_subscription_id: Type.Optional(
                    Type.String({ description: 'Identifier for the loyalty subscription' }),
                  ),
                }),
              ),
              products: Type.Optional(
                Type.Array(
                  Type.Object({
                    category: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'List of categories the product belongs to',
                      }),
                    ),
                    price: Type.Optional(Type.Number({ description: 'Price of the product' })),
                    productId: Type.Optional(
                      Type.String({ description: 'Unique identifier for the product' }),
                    ),
                    quantity: Type.Optional(
                      Type.Number({ description: 'Quantity of the product' }),
                    ),
                    variantId: Type.Optional(
                      Type.String({ description: 'Identifier for the product variant' }),
                    ),
                  }),
                  { description: 'List of products in the order' },
                ),
              ),
              status: Type.Optional(Type.String({ description: 'Current status of the order' })),
              storeId: Type.Optional(
                Type.String({ description: 'Identifier for the store where the order was placed' }),
              ),
              updatedAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Timestamp when the order was last updated',
                }),
              ),
            }),
          ),
          rewardId: Type.Optional(
            Type.String({ format: 'uuid', description: 'Unique identifier for the reward' }),
          ),
          ttl: Type.Optional(
            Type.Integer({
              minimum: 1,
              description: 'Time to live in seconds for the redemption request',
            }),
          ),
          autoComplete: Type.Optional(
            Type.Boolean({
              description: 'Whether the redemption should be automatically completed',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete',
    describeRoute({
      description: 'Completes voucher redeem request.',
      operationId: 'completeRedeemTransaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RedeemSchema)) } },
          description: 'Voucher Redeem completed',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Precondition Failed',
        },
        '417': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Expectation Failed',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Complete redeem voucher request',
      tags: ['Reward'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    describeRoute({
      description: 'Revoke attributed vouchers.',
      operationId: 'revokeVouchers',
      responses: {
        '204': { description: 'Successful revocation of voucher' },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Revoke vouchers',
      tags: ['Reward'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ attributedRewardIds: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    describeRoute({
      description: 'Validates a reward.',
      operationId: 'validateReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    authorize: Type.Optional(
                      Type.Boolean({ description: 'Boolean value to authorize a reward or not' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Reward successfully validated',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Validate a reward',
      tags: ['Reward'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          attributedRewardId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Unique identifier for the attributed reward',
            }),
          ),
          code: Type.Optional(Type.String({ description: 'Validation code for the reward' })),
          contactId: Type.Optional(
            Type.Integer({ minimum: 1, description: 'Unique identifier for the contact' }),
          ),
          loyaltySubscriptionId: Type.Optional(
            Type.String({ description: 'Identifier for the loyalty subscription' }),
          ),
          pointOfSellId: Type.Optional(
            Type.String({ description: 'Identifier for the point of sale' }),
          ),
          rewardId: Type.Optional(
            Type.String({ format: 'uuid', description: 'Unique identifier for the reward' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/rewards/:rid',
    describeRoute({
      description: 'Returns reward information.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    attributionPerConsumer: Type.Optional(
                      Type.Integer({
                        description:
                          'Maximum number of times a consumer can be attributed this reward',
                      }),
                    ),
                    balanceDefinitionId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier for the balance definition',
                      }),
                    ),
                    code: Type.Optional(Type.String({ description: 'Unique code for the reward' })),
                    codeCount: Type.Optional(
                      Type.Integer({ description: 'Total number of codes generated' }),
                    ),
                    codeGeneratorId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier for the code generator',
                      }),
                    ),
                    codePoolId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier for the code pool',
                      }),
                    ),
                    config: Type.Optional(
                      Type.String({ description: 'Configuration settings for the reward' }),
                    ),
                    createdAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Timestamp when the reward was created',
                      }),
                    ),
                    disabledAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Disabled date of the reward',
                      }),
                    ),
                    endDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'End date of the reward validity',
                      }),
                    ),
                    expirationDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Expiration date of the reward',
                      }),
                    ),
                    expirationModifier: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('startOfPeriod'),
                          Type.Literal('endOfPeriod'),
                          Type.Literal('noModification'),
                        ],
                        {
                          description:
                            'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
                          default: 'noModification',
                        },
                      ),
                    ),
                    expirationUnit: Type.Optional(
                      Type.String({
                        description:
                          "Unit of time for the rewards's availability (e.g., day/week/month/year).",
                      }),
                    ),
                    expirationValue: Type.Optional(
                      Type.Integer({
                        description: 'Number of days/weeks/month/year for reward expiry',
                      }),
                    ),
                    generator: Type.Optional(
                      Type.Object({
                        createdAt: Type.Optional(
                          Type.String({ description: 'Timestamp when the reward was created' }),
                        ),
                        description: Type.Optional(
                          Type.String({ description: 'Public facing description of the reward' }),
                        ),
                        id: Type.Optional(
                          Type.String({
                            format: 'uuid',
                            description: 'Unique identifier for the reward',
                          }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Name of the reward' })),
                        pattern: Type.Optional(Type.String({ description: 'Generated pattern' })),
                        updatedAt: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description: 'Timestamp when the reward was created',
                          }),
                        ),
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier for the reward',
                      }),
                    ),
                    limits: Type.Optional(
                      Type.Array(
                        Type.Object({
                          createdAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp when the reward limit was created',
                            }),
                          ),
                          durationUnit: Type.Optional(
                            Type.String({
                              description:
                                "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
                            }),
                          ),
                          durationValue: Type.Optional(
                            Type.Integer({
                              description: 'Number of days/weeks/month/year for reward limit',
                            }),
                          ),
                          limitValue: Type.Optional(
                            Type.Integer({ description: 'Value of the limit' }),
                          ),
                          rewardLimitId: Type.Optional(
                            Type.String({ description: 'Unique identifier for the reward limit' }),
                          ),
                          slidingSchedule: Type.Optional(
                            Type.Boolean({
                              description:
                                'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
                            }),
                          ),
                          type: Type.Optional(Type.String({ description: 'Type of reward' })),
                          updatedAt: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Timestamp when the reward limit was created',
                            }),
                          ),
                        }),
                        { description: 'Attribution / Redeem Limits for the reward' },
                      ),
                    ),
                    loyaltyProgramId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description:
                          'Id of the loyalty program to which the current reward belongs to',
                      }),
                    ),
                    meta: Type.Optional(
                      Type.Record(Type.String(), Type.Any(), {
                        description: 'Additional data for reward definition',
                      }),
                    ),
                    name: Type.Optional(Type.String({ description: 'Name of the reward' })),
                    products: Type.Optional(
                      Type.Array(
                        Type.Object({
                          createdAt: Type.Optional(
                            Type.String({ description: 'Timestamp when the product was created' }),
                          ),
                          imageRef: Type.Optional(
                            Type.String({ description: 'URL of the product image' }),
                          ),
                          productId: Type.Optional(
                            Type.String({ description: 'Unique identifier for the product' }),
                          ),
                          value: Type.Optional(Type.String({ description: 'string' })),
                        }),
                        { description: 'Selected products for reward definition' },
                      ),
                    ),
                    publicDescription: Type.Optional(
                      Type.String({ description: 'Public description for the reward' }),
                    ),
                    publicImage: Type.Optional(
                      Type.String({ description: 'Public Image for the reward' }),
                    ),
                    publicName: Type.Optional(
                      Type.String({ description: 'Public name for the reward' }),
                    ),
                    redeemPerConsumer: Type.Optional(
                      Type.Integer({ description: 'Defines the redeem limit for the consumer' }),
                    ),
                    redeemRules: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Rules defined to redeem a reward',
                      }),
                    ),
                    rewardConfigs: Type.Optional(
                      Type.Object({
                        attribution: Type.Optional(
                          Type.String({ description: 'Attribution config of the reward' }),
                        ),
                        code: Type.Optional(
                          Type.String({ description: 'Code config of the reward' }),
                        ),
                        value: Type.Optional(
                          Type.String({ description: 'Value config of the reward' }),
                        ),
                      }),
                    ),
                    rule: Type.Optional(
                      Type.Object({
                        condition: Type.Optional(RuleConditionResponseSchema),
                        createdAt: Type.Optional(
                          Type.String({ description: 'Timestamp when the rule was created' }),
                        ),
                        description: Type.Optional(
                          Type.String({ description: 'Description of the rule' }),
                        ),
                        event: Type.Optional(
                          Type.Object({
                            name: Type.Optional(Type.String({ description: 'Name of the event' })),
                            source: Type.Optional(
                              Type.String({ description: 'Source of the event' }),
                            ),
                          }),
                        ),
                        isInternal: Type.Optional(
                          Type.Boolean({
                            description: "Metric to identify if it's an internal rule or not",
                          }),
                        ),
                        loyaltyProgramId: Type.Optional(
                          Type.String({
                            description: 'Loyalty Program id to which current rule is associated',
                          }),
                        ),
                        loyaltyVersionId: Type.Optional(
                          Type.Integer({
                            description: 'Loyalty Version id to which current rule is associated',
                          }),
                        ),
                        meta: Type.Optional(
                          Type.Any({ description: 'Additional data to define the rule' }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Rule name' })),
                        results: Type.Optional(
                          Type.Array(
                            Type.Object({
                              action: Type.Optional(
                                Type.String({ description: 'Action for the defined rule' }),
                              ),
                              parameters: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    name: Type.Optional(
                                      Type.String({ description: 'Name of the rule' }),
                                    ),
                                    value: Type.Optional(ValueResponseSchema),
                                  }),
                                  { description: 'Parameters to define the reward' },
                                ),
                              ),
                              service: Type.Optional(
                                Type.String({
                                  description: 'Selected service to define the reward',
                                }),
                              ),
                            }),
                            { description: 'Results of the rule definition' },
                          ),
                        ),
                        ruleId: Type.Optional(
                          Type.String({ description: 'Unique identifier for the rule' }),
                        ),
                        ruleType: Type.Optional(Type.String({ description: 'Type of the rule' })),
                        updatedAt: Type.Optional(
                          Type.String({ description: 'Timestamp when the rule was updated' }),
                        ),
                      }),
                    ),
                    startDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'Start date of attribution of the reward',
                      }),
                    ),
                    subtractBalanceDefinitionId: Type.Optional(
                      Type.String({
                        description:
                          'Id of the selected balance while redeeming / attributing a reward',
                      }),
                    ),
                    subtractBalanceStrategy: Type.Optional(
                      Type.String({
                        description:
                          'Strategy of the Balance while redeeming / attributing a reward',
                      }),
                    ),
                    subtractBalanceValue: Type.Optional(
                      Type.Integer({
                        description:
                          'Amount of balance to be selected while redeeming / attributing a reward',
                      }),
                    ),
                    subtractTotalBalance: Type.Optional(
                      Type.Boolean({
                        description: 'Value to indicate to subtract full balance or not',
                      }),
                    ),
                    totalAttribution: Type.Optional(
                      Type.Integer({
                        description: 'Defines the limit to which a consumer can attribute a reward',
                      }),
                    ),
                    totalRedeem: Type.Optional(
                      Type.Integer({
                        description: 'Defines the limit to which a consumer can redeem a reward',
                      }),
                    ),
                    triggerId: Type.Optional(
                      Type.String({ description: 'Id of the Rule to be updated for that reward' }),
                    ),
                    unit: Type.Optional(
                      Type.String({ description: 'Selected unit of the balance' }),
                    ),
                    updatedAt: Type.Optional(
                      Type.String({
                        description: 'Timestamp for when this reward was last updated.',
                      }),
                    ),
                    value: Type.Optional(
                      Type.Number({
                        description: 'Value of metric in selected config for reward definition',
                      }),
                    ),
                    valueType: Type.Optional(
                      Type.String({ description: 'Type of config selected for reward definition' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of reward data',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get reward information',
      tags: ['Reward'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), rid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/vouchers',
    describeRoute({
      description: 'Get voucher for a contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    contactId: Type.Optional(
                      Type.Integer({
                        description: 'Contact id associated with the current reward',
                      }),
                    ),
                    contactRewards: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.Optional(Type.String({ description: 'Generated code' })),
                          consumedAt: Type.Optional(
                            Type.String({
                              description: 'Timestamp when the reward limit was consumed',
                            }),
                          ),
                          createdAt: Type.Optional(
                            Type.String({
                              description: 'Timestamp when the reward limit was created',
                            }),
                          ),
                          expirationDate: Type.Optional(
                            Type.String({ description: 'Reward expiration date' }),
                          ),
                          id: Type.Optional(
                            Type.String({ description: 'Unique identifier for the contact' }),
                          ),
                          meta: Type.Optional(
                            Type.Record(Type.String(), Type.Any(), {
                              description: 'Additional data for the reward',
                            }),
                          ),
                          rewardId: Type.Optional(
                            Type.String({ description: 'Unique identifier for the reward' }),
                          ),
                          unit: Type.Optional(
                            Type.String({
                              description: 'Unit of the balance selected in the reward definition',
                            }),
                          ),
                          updatedAt: Type.Optional(
                            Type.String({
                              description: 'Timestamp when the reward limit was updated',
                            }),
                          ),
                          value: Type.Optional(
                            Type.Number({ description: 'Value of the selected reward config' }),
                          ),
                          validFrom: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Date from which the voucher becomes valid',
                            }),
                          ),
                        }),
                        { description: 'List of all the rewards for current contact' },
                      ),
                    ),
                    count: Type.Optional(
                      Type.Integer({
                        description: 'Count of the rewards associated with the current contact',
                      }),
                    ),
                    loyaltyProgramId: Type.Optional(
                      Type.String({ description: 'Loyalty Program Id for the contact' }),
                    ),
                    loyaltySubscriptionId: Type.Optional(
                      Type.String({ description: 'Loyalty Subscription Id for the contact' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Voucher list successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get voucher for a contact',
      tags: ['Reward'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          sortField: Type.Optional(
            Type.Union([Type.Literal('updatedAt'), Type.Literal('createdAt')], {
              default: 'updatedAt',
            }),
          ),
          contactId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          metadata_key_value: Type.Optional(Type.String()),
          rewardId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid',
    describeRoute({
      description: 'Manually assigns a tier to a specific membership.',
      operationId: 'addSubscriptionToTier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    contactId: Type.Optional(
                      Type.Integer({ description: 'Contact to which the tier is assigned' }),
                    ),
                    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
                    groupId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Group Id to which the tier is associated',
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'Unique identifier for the assigned tier',
                      }),
                    ),
                    loyaltyProgramId: Type.Optional(
                      Type.String({ format: 'uuid', description: 'Associated loyalty program Id' }),
                    ),
                    meta: Type.Optional(
                      Type.Record(Type.String(), Type.Any(), { description: 'object' }),
                    ),
                    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
                  }),
                ),
              ),
            },
          },
          description: 'Tier successfully assigned to membership',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Assign a tier',
      tags: ['Tier'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pid: Type.String({ format: 'uuid' }),
          cid: Type.String({ format: 'uuid' }),
          tid: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups',
    describeRoute({
      description: 'Returns the list of tier groups defined within the loyalty program.',
      operationId: 'getListOfTierGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ items: Type.Optional(Type.Array(TierGroupSchema)) }),
                ),
              ),
            },
          },
          description: 'Tier group list successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'List tier groups',
      tags: ['Tier'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups',
    describeRoute({
      description:
        'Creates a new tier group in a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'createTierGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TierGroupSchema)) },
          },
          description: 'Tier group successfully created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request is malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
      },
      summary: 'Create a tier group',
      tags: ['Tier'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          downgradeStrategy: Type.Optional(
            Type.Union(
              [
                Type.Literal('real_time'),
                Type.Literal('membership_anniversary'),
                Type.Literal('tier_anniversary'),
              ],
              {
                description:
                  'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
                default: 'real_time',
              },
            ),
          ),
          name: Type.String({ description: 'Name of the tier group' }),
          meta: Type.Optional(
            Type.Object(
              {
                isInternal: Type.Optional(
                  Type.Boolean({ description: 'Indicates whether the tier group is internal.' }),
                ),
              },
              {
                description: 'Additional metadata for the tier group.',
                examples: [{ isInternal: true }],
              },
            ),
          ),
          tierOrder: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Order of the tiers in the group in ascending order',
            }),
          ),
          upgradeStrategy: Type.Optional(
            Type.Union(
              [
                Type.Literal('real_time'),
                Type.Literal('membership_anniversary'),
                Type.Literal('tier_anniversary'),
              ],
              {
                description:
                  'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
                default: 'real_time',
              },
            ),
          ),
          upgradeSchedule: Type.Optional(
            Type.Object(
              {
                durationValue: Type.Optional(
                  Type.Integer({ description: 'Duration value for the schedule.' }),
                ),
                durationUnit: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                      Type.Literal('year'),
                    ],
                    { description: 'Duration unit for the schedule.' },
                  ),
                ),
                durationModifier: Type.Optional(
                  Type.Union([Type.Literal('start_of_period'), Type.Literal('end_of_period')], {
                    description: 'Modifier for the duration.',
                  }),
                ),
                scheduledDate: Type.Optional(
                  Type.String({ description: 'Scheduled date in DD/MM format.' }),
                ),
              },
              {
                description:
                  'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
              },
            ),
          ),
          downgradeSchedule: Type.Optional(
            Type.Object(
              {
                durationValue: Type.Optional(
                  Type.Integer({ description: 'Duration value for the schedule.' }),
                ),
                durationUnit: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('month'),
                      Type.Literal('year'),
                    ],
                    { description: 'Duration unit for the schedule.' },
                  ),
                ),
                durationModifier: Type.Optional(
                  Type.Union([Type.Literal('start_of_period'), Type.Literal('end_of_period')], {
                    description: 'Modifier for the duration.',
                  }),
                ),
                scheduledDate: Type.Optional(
                  Type.String({ description: 'Scheduled date in DD/MM format.' }),
                ),
              },
              {
                description:
                  'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description: 'Returns tier group information.',
      operationId: 'getTierGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TierGroupSchema)) },
          },
          description: 'Tier group information successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get tier group',
      tags: ['Tier'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), gid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description:
        'Updates a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'updateTierGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TierGroupSchema)) },
          },
          description: 'Tier group successfully updated',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update tier group',
      tags: ['Tier'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), gid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          downgradeStrategy: Type.Optional(
            Type.Union(
              [
                Type.Literal('real_time'),
                Type.Literal('membership_anniversary'),
                Type.Literal('tier_anniversary'),
              ],
              {
                description:
                  'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
                default: 'real_time',
              },
            ),
          ),
          name: Type.String({ description: 'Name of the tier group' }),
          meta: Type.Optional(
            Type.Object(
              {
                isInternal: Type.Optional(
                  Type.Boolean({ description: 'Indicates whether the tier group is internal.' }),
                ),
              },
              {
                description: 'Additional metadata for the tier group.',
                examples: [{ isInternal: true }],
              },
            ),
          ),
          tierOrder: Type.Array(Type.String({ format: 'uuid' }), {
            description: 'Order of the tiers in the group in ascending order',
            examples: [[]],
          }),
          upgradeStrategy: Type.Optional(
            Type.Union(
              [
                Type.Literal('real_time'),
                Type.Literal('membership_anniversary'),
                Type.Literal('tier_anniversary'),
              ],
              {
                description:
                  'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
                default: 'real_time',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description:
        'Deletes a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTierGroup',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Tier group successfully deleted',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete tier group',
      tags: ['Tier'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), gid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers',
    describeRoute({
      description:
        'Creates a new tier in a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'createTierForTierGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TierSchema)) } },
          description: 'Tier successfully created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a tier',
      tags: ['Tier'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), gid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accessConditions: Type.Array(
            Type.Object({
              balanceDefinitionId: Type.Optional(
                Type.String({
                  format: 'uuid',
                  description: 'Balance definition identifier for accessing the tier',
                }),
              ),
              minimumValue: Type.Optional(
                Type.Integer({ description: 'Minimum value required to access the tier' }),
              ),
            }),
          ),
          imageRef: Type.Optional(Type.String({ description: 'Image of the tier' })),
          name: Type.String({ description: 'Name of the tier to be created' }),
          tierRewards: Type.Optional(
            Type.Array(
              Type.Object({
                rewardId: Type.Optional(
                  Type.String({ format: 'uuid', description: 'Reward unique identifier' }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tiers',
    describeRoute({
      description: 'Returns the list of tiers defined within the loyalty program.',
      operationId: 'getLoyaltyProgramTier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ items: Type.Optional(Type.Array(TierSchema)) })),
              ),
            },
          },
          description: 'Tier list successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'List tiers',
      tags: ['Tier'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pid: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    describeRoute({
      description:
        'Modifies an existing tier for the specified tier group *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'updateTier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TierSchema)) } },
          description: 'Tier successfully updated',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update tier',
      tags: ['Tier'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accessConditions: Type.Array(
            Type.Object({
              balanceDefinitionId: Type.Optional(
                Type.String({
                  format: 'uuid',
                  description: 'Balance definition identifier for accessing the tier',
                }),
              ),
              minimumValue: Type.Optional(
                Type.Integer({ description: 'Minimum value required to access the tier' }),
              ),
            }),
          ),
          imageRef: Type.Optional(Type.String({ description: 'Image of the tier' })),
          name: Type.String({ description: 'Name of the tier to be created' }),
          tierRewards: Type.Array(
            Type.Object({
              rewardId: Type.Optional(
                Type.String({ format: 'uuid', description: 'Reward unique identifier' }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    describeRoute({
      description:
        'Deletes a tier from a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTier',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Tier successfully deleted',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete tier',
      tags: ['Tier'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String({ format: 'uuid' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
