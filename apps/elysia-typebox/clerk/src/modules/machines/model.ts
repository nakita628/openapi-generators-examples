import { t, type UnwrapSchema } from 'elysia'
import { MachineSchema } from '../../components/schemas'

export const MachinesModel = {
  ListMachinesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    query: t.Optional(t.String()),
    order_by: t.Optional(t.String({ default: '-created_at' })),
  }),
  ListMachinesResponse200: t.Object({
    data: t.Array(MachineSchema),
    total_count: t.Integer({ maximum: 9007199254740991, description: 'Total number of machines' }),
  }),
  CreateMachineBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 255, description: 'The name of the machine' }),
    scoped_machines: t.Optional(
      t.Array(t.String(), {
        maxItems: 150,
        description:
          'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
      }),
    ),
    default_token_ttl: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 315360000,
        description:
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        default: 3600,
      }),
    ),
  }),
  CreateMachineResponse200: t.Intersect([
    MachineSchema,
    t.Object({
      secret_key: t.Readonly(
        t.String({
          description: 'The secret key for the machine, only returned upon creation.',
          readOnly: true,
        }),
      ),
    }),
  ]),
  GetMachineParams: t.Object({ machine_id: t.String() }),
  DeleteMachineParams: t.Object({ machine_id: t.String() }),
  DeleteMachineResponse200: t.Object({
    object: t.Literal('machine', { description: "String representing the object's type." }),
    id: t.String({ description: 'The ID of the deleted machine' }),
    deleted: t.Literal(true, { description: 'Whether the machine was successfully deleted' }),
  }),
  UpdateMachineParams: t.Object({ machine_id: t.String() }),
  UpdateMachineBody: t.Object({
    name: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The name of the machine' }),
    ),
    default_token_ttl: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 315360000,
        description:
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
      }),
    ),
  }),
  GetMachineSecretKeyParams: t.Object({ machine_id: t.String() }),
  GetMachineSecretKeyResponse200: t.Object({
    object: t.Literal('machine_secret_key', {
      description: "String representing the object's type.",
    }),
    secret: t.Readonly(
      t.String({ description: 'The secret key for the machine.', readOnly: true }),
    ),
  }),
  RotateMachineSecretKeyParams: t.Object({ machine_id: t.String() }),
  RotateMachineSecretKeyBody: t.Object({
    previous_token_ttl: t.Integer({
      minimum: 0,
      maximum: 28800,
      description:
        'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
    }),
  }),
  RotateMachineSecretKeyResponse200: t.Object({
    object: t.Literal('machine_secret_key', {
      description: "String representing the object's type.",
    }),
    secret: t.Readonly(
      t.String({ description: 'The secret key for the machine.', readOnly: true }),
    ),
  }),
  CreateMachineScopeParams: t.Object({ machine_id: t.String() }),
  CreateMachineScopeBody: t.Object({
    to_machine_id: t.String({
      description: 'The ID of the machine that will be scoped to the current machine',
    }),
  }),
  DeleteMachineScopeParams: t.Object({ machine_id: t.String(), other_machine_id: t.String() }),
  DeleteMachineScopeResponse200: t.Object({
    object: t.Literal('machine_scope', { description: "String representing the object's type." }),
    from_machine_id: t.String({
      description: 'The ID of the machine that had access to the target machine',
    }),
    to_machine_id: t.String({ description: 'The ID of the machine that was being accessed' }),
    deleted: t.Literal(true, { description: 'Whether the machine scope was successfully deleted' }),
  }),
} as const

export type MachinesModel = {
  [k in keyof typeof MachinesModel]: UnwrapSchema<(typeof MachinesModel)[k]>
}
