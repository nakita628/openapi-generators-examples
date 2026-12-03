import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GrantBlockSchema,
  LedgerAccountBalanceSchema,
  LedgerEntrySchema,
  LedgerOperationSchema,
} from '../components'

const t = initTRPC.create()

export const ledgerOperationsRouter = t.router({
  postLedgerOperationsReleaseAuthorization: t.procedure
    .output(
      type({
        'ledger_operation?': LedgerOperationSchema.describe(
          '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
        ),
        ledger_operations: type(
          LedgerOperationSchema.describe('Resource object representing ledger_operation'),
        )
          .array()
          .describe(
            'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
          ),
        ledger_account_balance: LedgerAccountBalanceSchema.describe(
          'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
        ),
        grant_blocks: type(GrantBlockSchema.describe('Resource object representing grant_block'))
          .array()
          .describe(
            'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
          ),
        ledger_entries: type(
          LedgerEntrySchema.describe('Resource object representing ledger_entry'),
        )
          .array()
          .describe(
            'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsCapture: t.procedure
    .output(
      type({
        'ledger_operation?': LedgerOperationSchema.describe(
          '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
        ),
        ledger_operations: type(
          LedgerOperationSchema.describe('Resource object representing ledger_operation'),
        )
          .array()
          .describe(
            'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
          ),
        ledger_account_balance: LedgerAccountBalanceSchema.describe(
          'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
        ),
        grant_blocks: type(GrantBlockSchema.describe('Resource object representing grant_block'))
          .array()
          .describe(
            'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
          ),
        ledger_entries: type(
          LedgerEntrySchema.describe('Resource object representing ledger_entry'),
        )
          .array()
          .describe(
            'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsAllocate: t.procedure
    .output(
      type({
        ledger_account_balance: LedgerAccountBalanceSchema.describe(
          'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
        ),
        ledger_operations: type(
          LedgerOperationSchema.describe('Resource object representing ledger_operation'),
        )
          .array()
          .describe(
            "The resulting [`ledger_operations`](/docs/api/ledger_operations) resource for this allocate operation. Has `type` `allocation` and reflects the movement of credit grants into the subscription's provisioned balance.\n",
          ),
        grant_blocks: type(GrantBlockSchema.describe('Resource object representing grant_block'))
          .array()
          .describe(
            'The [`grant_blocks`](/docs/api/grant_blocks) created for this allocation, each tracking the issued credit grants, remaining balance, holds, expiry, and rollover state for the subscription.\n',
          ),
        ledger_entries: type(
          LedgerEntrySchema.describe('Resource object representing ledger_entry'),
        )
          .array()
          .describe(
            'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements of type `credit` that make up this allocation.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsAuthorize: t.procedure
    .output(
      type({
        'ledger_operation?': LedgerOperationSchema.describe(
          '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
        ),
        ledger_operations: type(
          LedgerOperationSchema.describe('Resource object representing ledger_operation'),
        )
          .array()
          .describe(
            'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
          ),
        ledger_account_balance: LedgerAccountBalanceSchema.describe(
          'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
        ),
        grant_blocks: type(GrantBlockSchema.describe('Resource object representing grant_block'))
          .array()
          .describe(
            'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
          ),
        ledger_entries: type(
          LedgerEntrySchema.describe('Resource object representing ledger_entry'),
        )
          .array()
          .describe(
            'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerOperations: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        subscription_id: type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'unit_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'created_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'type?': type({
          'is?': type(
            "'allocation' | 'capture' | 'authorize' | 'release_authorization' | 'capture_authorization' | 'expiry' | 'void' | 'rollover' | 'adjustment' | 'overdraft_settlement'",
          ).describe(
            '* `allocation` - Allocation Operation\n* `capture` - Capture Operation\n* `authorize` - Authorization Operation\n* `release_authorization` - Release Authorization Operation\n* `capture_authorization` - Capture Authorization Operation\n* `expiry` - Expiry Operation\n* `void` - Void Operation\n* `rollover` - Rollover Operation\n* `adjustment` - Overdraft Adjustment Operation\n* `overdraft_settlement` - Settle Overdraft Amount Operation',
          ),
          'in?': type(
            "'allocation' | 'capture' | 'authorize' | 'release_authorization' | 'capture_authorization' | 'expiry' | 'void' | 'rollover' | 'adjustment' | 'overdraft_settlement'",
          ).describe(
            '* `allocation` - Allocation Operation\n* `capture` - Capture Operation\n* `authorize` - Authorization Operation\n* `release_authorization` - Release Authorization Operation\n* `capture_authorization` - Capture Authorization Operation\n* `expiry` - Expiry Operation\n* `void` - Void Operation\n* `rollover` - Rollover Operation\n* `adjustment` - Overdraft Adjustment Operation\n* `overdraft_settlement` - Settle Overdraft Amount Operation',
          ),
        }),
        'sort_by?': type({ 'asc?': "'created_at'", 'desc?': "'created_at'", '+': 'delete' }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            ledger_operation: LedgerOperationSchema.describe(
              'Resource object representing ledger_operation',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLedgerOperationsCaptureAuthorization: t.procedure
    .output(
      type({
        'ledger_operation?': LedgerOperationSchema.describe(
          '**Deprecated.** Use [`ledger_operations`](#ledger_operations) instead. The single [`ledger_operation`](/docs/api/ledger_operations) resulting from this capture_authorization. Retained for backward compatibility.\n',
        ),
        ledger_operations: type(
          LedgerOperationSchema.describe('Resource object representing ledger_operation'),
        )
          .array()
          .describe(
            'The resulting [`ledger_operations`](/docs/api/ledger_operations) for this capture_authorization. Array of one or more ledger operations.\n',
          ),
        ledger_account_balance: LedgerAccountBalanceSchema.describe(
          'Summarized real-time [`ledger_account_balance`](/docs/api/ledger_account_balances) after this capture_authorization.\n',
        ),
        grant_blocks: type(GrantBlockSchema.describe('Resource object representing grant_block'))
          .array()
          .describe(
            'The [`grant_blocks`](/docs/api/grant_blocks) affected by this operation, each reflecting its updated balances after the operation.\n',
          ),
        ledger_entries: type(
          LedgerEntrySchema.describe('Resource object representing ledger_entry'),
        )
          .array()
          .describe(
            'The [`ledger_entries`](/docs/api/ledger_entries) recorded by this operation --- immutable, per-grant-block movements (typically `debit`, and `unhold` when releasing any unused hold) that make up this capture_authorization.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerOperationsLedgerOperationId: t.procedure
    .input(type({ 'ledger-operation-id': 'string' }))
    .output(
      type({
        ledger_operation: LedgerOperationSchema.describe(
          'The [`ledger_operation`](/docs/api/ledger_operations) resource matching the given `id`, containing the full\ndetails of the operation including its `type`, `amount`, balance snapshots (`provisioned_start_balance`,\n`provisioned_end_balance`, `overdraft_start_balance`, `overdraft_end_balance`),\ntimestamps, and any associated `metadata`.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
