import { t, type UnwrapSchema } from 'elysia'
import {
  StartupConfigurationDtoSchema,
  StartupRemoteAccessDtoSchema,
  StartupUserDtoSchema,
} from '../../components/schemas'

export const StartupModel = {
  UpdateInitialConfigurationBody: StartupConfigurationDtoSchema,
  SetRemoteAccessBody: StartupRemoteAccessDtoSchema,
  UpdateStartupUserBody: StartupUserDtoSchema,
} as const

export type StartupModel = {
  [k in keyof typeof StartupModel]: UnwrapSchema<(typeof StartupModel)[k]>
}
