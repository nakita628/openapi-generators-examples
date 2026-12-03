import { t, type UnwrapSchema } from 'elysia'

export const CustomersModel = {
  getCustomersResponse302: t.Object({ location: t.Optional(t.String()) }),
  getCustomerParams: t.Object({ account: t.Integer({ maximum: 9007199254740991 }) }),
  getCustomerResponse200: t.Object({
    address: t.Optional(t.String()),
    balance: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    city: t.Optional(t.String()),
    company_name: t.Optional(t.String()),
    company_website: t.Optional(t.String()),
    country: t.Optional(t.String()),
    creditlimit: t.Optional(t.String()),
    email: t.Optional(t.String()),
    fax: t.Optional(t.String()),
    firstname: t.Optional(t.String()),
    lastname: t.Optional(t.String()),
    phone: t.Optional(t.String()),
    postcode: t.Optional(t.String()),
    state: t.Optional(t.String()),
    username: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCustomersByAccountAnnouncementsParams: t.Object({
    account: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCustomersByAccountAnnouncementsResponse200: t.Object({
    list: t.Optional(t.Array(t.Unknown())),
  }),
  getCustomersByAccountAnnouncementsResponse404: t.Unknown(),
  getCustomersByAccountAnnouncementsByAnnouncement_idParams: t.Object({
    announcement_id: t.String(),
  }),
  getCustomersByAccountAnnouncementsByAnnouncement_idResponse200: t.Unknown(),
  getCustomersByAccountAnnouncementsByAnnouncement_idResponse404: t.Object({
    error: t.Optional(t.String()),
  }),
  deleteCustomersByAccountAnnouncementsByAnnouncement_idResponse404: t.Unknown(),
  deleteCustomersByAccountAnnouncementsByAnnouncement_idResponse410: t.Unknown(),
} as const

export type CustomersModel = {
  [k in keyof typeof CustomersModel]: UnwrapSchema<(typeof CustomersModel)[k]>
}
