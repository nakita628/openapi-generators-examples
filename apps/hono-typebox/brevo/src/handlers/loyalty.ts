import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), bdid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), bdid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), bdid: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), bdid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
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
            Type.Boolean({ description: 'Determines if the limit resets on a rolling schedule.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    tbValidator(
      'param',
      Type.Object({
        pid: Type.String({ format: 'uuid' }),
        bdid: Type.String({ format: 'uuid' }),
        blid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    tbValidator(
      'param',
      Type.Object({
        pid: Type.String({ format: 'uuid' }),
        bdid: Type.String({ format: 'uuid' }),
        blid: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'json',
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
            Type.Boolean({ description: 'Determines if the limit resets on a rolling schedule.' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    tbValidator(
      'param',
      Type.Object({
        pid: Type.String({ format: 'uuid' }),
        bdid: Type.String({ format: 'uuid' }),
        blid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/contact-balances',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/create-order',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    tbValidator('param', Type.Object({ cid: Type.String(), pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), cid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/transaction-history',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
        transactionType: Type.Optional(Type.Union([Type.Literal('credit'), Type.Literal('debit')])),
        loyaltySubscriptionId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/cancel',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/complete',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/config/programs/:pid',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Loyalty Program description' })),
        meta: Type.Optional(Type.Object({}, { description: 'Loyalty Program meta data' })),
        name: Type.String({ description: 'Loyalty Program name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/loyalty/config/programs/:pid',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Loyalty Program description' })),
        meta: Type.Optional(Type.Object({}, { description: 'Loyalty Program meta data' })),
        name: Type.Optional(Type.String({ description: 'Loyalty Program name' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid/account-info',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/contact/:cid',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/publish',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/subscription-members',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ memberContactIds: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        contactId: Type.Integer({
          minimum: 1,
          description: 'Required contact ID; must be greater than 0.',
        }),
        loyaltySubscriptionId: Type.Optional(
          Type.String({ maxLength: 64, description: 'Optional subscription ID (max length 64).' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), cpid: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/offers',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/offers',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/attribute',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
                  quantity: Type.Optional(Type.Number({ description: 'Quantity of the product' })),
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
          Type.Boolean({ description: 'Whether the redemption should be automatically completed' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ attributedRewardIds: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/rewards/:rid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), rid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/vouchers',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid',
    tbValidator(
      'param',
      Type.Object({
        pid: Type.String({ format: 'uuid' }),
        cid: Type.String({ format: 'uuid' }),
        tid: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), gid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), gid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), gid: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), gid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tiers',
    tbValidator('param', Type.Object({ pid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('draft')], { default: 'draft' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    tbValidator(
      'param',
      Type.Object({ pid: Type.String({ format: 'uuid' }), tid: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
