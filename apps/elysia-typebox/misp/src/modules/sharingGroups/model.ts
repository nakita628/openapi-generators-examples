import { t, type UnwrapSchema } from 'elysia'
import {
  OrganisationSchema,
  SharingGroupSchema,
  SharingGroupListItemSchema,
  SharingGroupOrganisationSchema,
  SharingGroupServerSchema,
} from '../../components/schemas'

export const SharingGroupsModel = {
  addSharingGroupResponse200: t.Object({
    SharingGroup: t.Optional(SharingGroupSchema),
    Organisation: t.Optional(OrganisationSchema),
    SharingGroupOrg: t.Optional(t.Array(SharingGroupOrganisationSchema)),
    SharingGroupServer: t.Optional(t.Array(SharingGroupServerSchema)),
    editable: t.Optional(t.Boolean()),
    deletable: t.Optional(t.Boolean()),
  }),
  editSharingGroupParams: t.Object({
    sharingGroupId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editSharingGroupResponse200: t.Object({
    SharingGroup: t.Optional(SharingGroupSchema),
    Organisation: t.Optional(OrganisationSchema),
    SharingGroupOrg: t.Optional(t.Array(SharingGroupOrganisationSchema)),
    SharingGroupServer: t.Optional(t.Array(SharingGroupServerSchema)),
    editable: t.Optional(t.Boolean()),
    deletable: t.Optional(t.Boolean()),
  }),
  deleteSharingGroupParams: t.Object({
    sharingGroupId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteSharingGroupResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'SharingGroup deleted' })),
    message: t.Optional(t.String({ example: 'SharingGroup deleted' })),
    url: t.Optional(t.String({ example: '/sharing_groups/delete/1' })),
  }),
  getSharingGroupResponse200: t.Object({
    response: t.Optional(t.Array(SharingGroupListItemSchema)),
  }),
  getSharingGroupByIdParams: t.Object({
    sharingGroupId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getSharingGroupByIdResponse200: t.Object({
    SharingGroup: t.Optional(SharingGroupSchema),
    Organisation: t.Optional(OrganisationSchema),
    SharingGroupOrg: t.Optional(t.Array(SharingGroupOrganisationSchema)),
    SharingGroupServer: t.Optional(t.Array(SharingGroupServerSchema)),
    editable: t.Optional(t.Boolean()),
    deletable: t.Optional(t.Boolean()),
  }),
  addOrganisationToSharingGroupParams: t.Object({
    sharingGroupId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    organisationId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  addOrganisationToSharingGroupResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Organisation added to the sharing group.' })),
    message: t.Optional(t.String({ example: 'Organisation added to the sharing group.' })),
    url: t.Optional(t.String({ example: '/sharing_groups/addOrg' })),
  }),
  removeOrganisationFromSharingGroupParams: t.Object({
    sharingGroupId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    organisationId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  removeOrganisationFromSharingGroupResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Organisation removed from the sharing group.' })),
    message: t.Optional(t.String({ example: 'Organisation removed from the sharing group.' })),
    url: t.Optional(t.String({ example: '/sharing_groups/removeOrg' })),
  }),
  addServerToSharingGroupParams: t.Object({
    sharingGroupId: t.Union([
      t.Union([
        t.Union([t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }), t.Null()]),
        t.Union([t.String({ format: 'uuid' }), t.Null()]),
      ]),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    serverId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  addServerToSharingGroupResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Server added to the sharing group.' })),
    message: t.Optional(t.String({ example: 'Server added to the sharing group.' })),
    url: t.Optional(t.String({ example: '/sharing_groups/addServer' })),
  }),
  removeServerFromSharingGroupParams: t.Object({
    sharingGroupServerId: t.Union([
      t.String({ pattern: '^\\d+$|^$', maxLength: 10, example: '1' }),
      t.Null(),
    ]),
    serverId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  removeServerFromSharingGroupResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Server removed from the sharing group.' })),
    message: t.Optional(t.String({ example: 'Server removed from the sharing group.' })),
    url: t.Optional(t.String({ example: '/sharing_groups/removeServer' })),
  }),
} as const

export type SharingGroupsModel = {
  [k in keyof typeof SharingGroupsModel]: UnwrapSchema<(typeof SharingGroupsModel)[k]>
}
