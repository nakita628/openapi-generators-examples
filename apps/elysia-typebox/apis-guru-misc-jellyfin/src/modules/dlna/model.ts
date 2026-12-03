import { t, type UnwrapSchema } from 'elysia'
import { DeviceProfileInfoSchema } from '../../components/schemas'

export const DlnaModel = {
  GetProfileInfosResponse200: t.Array(DeviceProfileInfoSchema),
  GetProfileParams: t.Object({ profileId: t.String({ description: 'Profile Id.' }) }),
  UpdateProfileParams: t.Object({ profileId: t.String({ description: 'Profile id.' }) }),
  DeleteProfileParams: t.Object({ profileId: t.String({ description: 'Profile id.' }) }),
  GetIconParams: t.Object({ fileName: t.String({ description: 'The icon filename.' }) }),
  GetConnectionManagerParams: t.Object({ serverId: t.String({ description: 'Server UUID.' }) }),
  GetConnectionManager_2Params: t.Object({ serverId: t.String({ description: 'Server UUID.' }) }),
  GetConnectionManager_3Params: t.Object({ serverId: t.String({ description: 'Server UUID.' }) }),
  ProcessConnectionManagerControlRequestParams: t.Object({
    serverId: t.String({ description: 'Server UUID.' }),
  }),
  GetContentDirectoryParams: t.Object({ serverId: t.String({ description: 'Server UUID.' }) }),
  GetContentDirectory_2Params: t.Object({ serverId: t.String({ description: 'Server UUID.' }) }),
  GetContentDirectory_3Params: t.Object({ serverId: t.String({ description: 'Server UUID.' }) }),
  ProcessContentDirectoryControlRequestParams: t.Object({
    serverId: t.String({ description: 'Server UUID.' }),
  }),
  GetMediaReceiverRegistrarParams: t.Object({
    serverId: t.String({ description: 'Server UUID.' }),
  }),
  ProcessMediaReceiverRegistrarControlRequestParams: t.Object({
    serverId: t.String({ description: 'Server UUID.' }),
  }),
  GetMediaReceiverRegistrar_2Params: t.Object({
    serverId: t.String({ description: 'Server UUID.' }),
  }),
  GetMediaReceiverRegistrar_3Params: t.Object({
    serverId: t.String({ description: 'Server UUID.' }),
  }),
  GetDescriptionXmlParams: t.Object({ serverId: t.String({ description: 'Server UUID.' }) }),
  GetDescriptionXml_2Params: t.Object({ serverId: t.String({ description: 'Server UUID.' }) }),
  GetIconIdParams: t.Object({
    serverId: t.String({ description: 'Server UUID.' }),
    fileName: t.String({ description: 'The icon filename.' }),
  }),
} as const

export type DlnaModel = { [k in keyof typeof DlnaModel]: UnwrapSchema<(typeof DlnaModel)[k]> }
