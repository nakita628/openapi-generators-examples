import { t, type UnwrapSchema } from 'elysia'
import { OrganizationSchema, ReceiverSchema, SenderSchema } from '../../components/schemas'

export const SettingsModel = {
  getSettingsOrganizationsResponse200: t.Array(OrganizationSchema),
  getSettingsOrganizationsByOrganizationNameParams: t.Object({ organizationName: t.String() }),
  putSettingsOrganizationsByOrganizationNameParams: t.Object({ organizationName: t.String() }),
  deleteSettingsOrganizationsByOrganizationNameParams: t.Object({ organizationName: t.String() }),
  getSettingsOrganizationsByOrganizationNameReceiversParams: t.Object({
    organizationName: t.String(),
  }),
  getSettingsOrganizationsByOrganizationNameReceiversResponse200: t.Array(ReceiverSchema),
  getSettingsOrganizationsByOrganizationNameReceiversByReceiverNameParams: t.Object({
    organizationName: t.String(),
    receiverName: t.String(),
  }),
  putSettingsOrganizationsByOrganizationNameReceiversByReceiverNameParams: t.Object({
    organizationName: t.String(),
    receiverName: t.String(),
  }),
  deleteSettingsOrganizationsByOrganizationNameReceiversByReceiverNameParams: t.Object({
    organizationName: t.String(),
    receiverName: t.String(),
  }),
  getSettingsOrganizationsByOrganizationNameSendersParams: t.Object({
    organizationName: t.String(),
  }),
  getSettingsOrganizationsByOrganizationNameSendersResponse200: t.Array(SenderSchema),
  getSettingsOrganizationsByOrganizationNameSendersBySenderNameParams: t.Object({
    organizationName: t.String(),
    senderName: t.String(),
  }),
  putSettingsOrganizationsByOrganizationNameSendersBySenderNameParams: t.Object({
    organizationName: t.String(),
    senderName: t.String(),
  }),
  putSettingsOrganizationsByOrganizationNameSendersBySenderNameResponse200: t.Array(SenderSchema),
  putSettingsOrganizationsByOrganizationNameSendersBySenderNameResponse201: t.Array(SenderSchema),
  deleteSettingsOrganizationsByOrganizationNameSendersBySenderNameParams: t.Object({
    organizationName: t.String(),
    senderName: t.String(),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}
