import { t, type UnwrapSchema } from 'elysia'

export const VariablesModel = {
  GetVariablesQuery: t.Object({ org: t.Optional(t.String()), orgID: t.Optional(t.String()) }),
  GetVariablesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostVariablesHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetVariablesIDParams: t.Object({ variableID: t.String() }),
  GetVariablesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PutVariablesIDParams: t.Object({ variableID: t.String() }),
  PutVariablesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteVariablesIDParams: t.Object({ variableID: t.String() }),
  DeleteVariablesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchVariablesIDParams: t.Object({ variableID: t.String() }),
  PatchVariablesIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetVariablesIDLabelsParams: t.Object({ variableID: t.String() }),
  GetVariablesIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostVariablesIDLabelsParams: t.Object({ variableID: t.String() }),
  PostVariablesIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteVariablesIDLabelsIDParams: t.Object({ variableID: t.String(), labelID: t.String() }),
  DeleteVariablesIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type VariablesModel = {
  [k in keyof typeof VariablesModel]: UnwrapSchema<(typeof VariablesModel)[k]>
}
