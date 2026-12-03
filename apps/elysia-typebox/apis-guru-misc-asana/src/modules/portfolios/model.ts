import { t, type UnwrapSchema } from 'elysia'
import {
  AddCustomFieldSettingRequestSchema,
  AddMembersRequestSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  PortfolioAddItemRequestSchema,
  PortfolioCompactSchema,
  PortfolioMembershipCompactSchema,
  PortfolioRemoveItemRequestSchema,
  PortfolioRequestSchema,
  PortfolioResponseSchema,
  ProjectCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveMembersRequestSchema,
} from '../../components/schemas'

export const PortfoliosModel = {
  getPortfoliosQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    workspace: t.String(),
    owner: t.String(),
  }),
  getPortfoliosResponse200: t.Object({ data: t.Optional(t.Array(PortfolioCompactSchema)) }),
  createPortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  createPortfolioBody: t.Object({ data: t.Optional(PortfolioRequestSchema) }),
  createPortfolioResponse201: t.Object({ data: t.Optional(PortfolioResponseSchema) }),
  getPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  getPortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getPortfolioResponse200: t.Object({ data: t.Optional(PortfolioResponseSchema) }),
  updatePortfolioParams: t.Object({ portfolio_gid: t.String() }),
  updatePortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updatePortfolioBody: t.Object({ data: t.Optional(PortfolioRequestSchema) }),
  updatePortfolioResponse200: t.Object({ data: t.Optional(PortfolioResponseSchema) }),
  deletePortfolioParams: t.Object({ portfolio_gid: t.String() }),
  deletePortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deletePortfolioResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  addCustomFieldSettingForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  addCustomFieldSettingForPortfolioQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  addCustomFieldSettingForPortfolioBody: t.Object({
    data: t.Optional(AddCustomFieldSettingRequestSchema),
  }),
  addCustomFieldSettingForPortfolioResponse200: t.Object({
    data: t.Optional(CustomFieldSettingResponseSchema),
  }),
  addItemForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  addItemForPortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  addItemForPortfolioBody: t.Object({ data: t.Optional(PortfolioAddItemRequestSchema) }),
  addItemForPortfolioResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  addMembersForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  addMembersForPortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  addMembersForPortfolioBody: t.Object({ data: t.Optional(AddMembersRequestSchema) }),
  addMembersForPortfolioResponse200: t.Object({ data: t.Optional(PortfolioResponseSchema) }),
  getCustomFieldSettingsForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  getCustomFieldSettingsForPortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getCustomFieldSettingsForPortfolioResponse200: t.Object({
    data: t.Optional(t.Array(CustomFieldSettingResponseSchema)),
  }),
  getItemsForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  getItemsForPortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getItemsForPortfolioResponse200: t.Object({ data: t.Optional(t.Array(ProjectCompactSchema)) }),
  getPortfolioMembershipsForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  getPortfolioMembershipsForPortfolioQuery: t.Object({
    user: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getPortfolioMembershipsForPortfolioResponse200: t.Object({
    data: t.Optional(t.Array(PortfolioMembershipCompactSchema)),
  }),
  removeCustomFieldSettingForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  removeCustomFieldSettingForPortfolioQuery: t.Object({ opt_pretty: t.Optional(t.Boolean()) }),
  removeCustomFieldSettingForPortfolioBody: t.Object({
    data: t.Optional(RemoveCustomFieldSettingRequestSchema),
  }),
  removeCustomFieldSettingForPortfolioResponse200: t.Object({
    data: t.Optional(EmptyResponseSchema),
  }),
  removeItemForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  removeItemForPortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  removeItemForPortfolioBody: t.Object({ data: t.Optional(PortfolioRemoveItemRequestSchema) }),
  removeItemForPortfolioResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  removeMembersForPortfolioParams: t.Object({ portfolio_gid: t.String() }),
  removeMembersForPortfolioQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  removeMembersForPortfolioBody: t.Object({ data: t.Optional(RemoveMembersRequestSchema) }),
  removeMembersForPortfolioResponse200: t.Object({ data: t.Optional(PortfolioResponseSchema) }),
} as const

export type PortfoliosModel = {
  [k in keyof typeof PortfoliosModel]: UnwrapSchema<(typeof PortfoliosModel)[k]>
}
