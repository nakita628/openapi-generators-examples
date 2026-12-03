import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MachineSchema, MachineScopeSchema } from '../components'

const t = initTRPC.create()

export const machinesRouter = t.router({
  getMachines: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'query?': 'string',
        'order_by?': 'string',
      }),
    )
    .output(
      type({
        data: type(MachineSchema).array(),
        total_count: type('number.integer').describe('Total number of machines'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachines: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the machine'),
        'scoped_machines?': type('string[]')
          .and(type('unknown[] <= 150'))
          .describe(
            'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
          ),
        'default_token_ttl?': type('number.integer >= 1 & number.integer <= 315360000').describe(
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        ),
      }),
    )
    .output(
      type(MachineSchema).and(
        type({
          secret_key: type('string').describe(
            'The secret key for the machine, only returned upon creation.',
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMachinesMachineId: t.procedure
    .input(type({ machine_id: 'string' }))
    .output(MachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMachinesMachineId: t.procedure
    .input(type({ machine_id: 'string' }))
    .output(
      type({
        object: type("'machine'").describe("String representing the object's type."),
        id: type('string').describe('The ID of the deleted machine'),
        deleted: type('true').describe('Whether the machine was successfully deleted'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMachinesMachineId: t.procedure
    .input(
      type({
        machine_id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the machine'),
        'default_token_ttl?': type('number.integer >= 1 & number.integer <= 315360000').describe(
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        ),
      }),
    )
    .output(MachineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMachinesMachineIdSecretKey: t.procedure
    .input(type({ machine_id: 'string' }))
    .output(
      type({
        object: type("'machine_secret_key'").describe("String representing the object's type."),
        secret: type('string').describe('The secret key for the machine.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachinesMachineIdSecretKeyRotate: t.procedure
    .input(
      type({
        machine_id: 'string',
        previous_token_ttl: type('number.integer >= 0 & number.integer <= 28800').describe(
          'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
        ),
      }),
    )
    .output(
      type({
        object: type("'machine_secret_key'").describe("String representing the object's type."),
        secret: type('string').describe('The secret key for the machine.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachinesMachineIdScopes: t.procedure
    .input(
      type({
        machine_id: 'string',
        to_machine_id: type('string').describe(
          'The ID of the machine that will be scoped to the current machine',
        ),
      }),
    )
    .output(MachineScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMachinesMachineIdScopesOtherMachineId: t.procedure
    .input(type({ machine_id: 'string', other_machine_id: 'string' }))
    .output(
      type({
        object: type("'machine_scope'").describe("String representing the object's type."),
        from_machine_id: type('string').describe(
          'The ID of the machine that had access to the target machine',
        ),
        to_machine_id: type('string').describe('The ID of the machine that was being accessed'),
        deleted: type('true').describe('Whether the machine scope was successfully deleted'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
