import { t, type UnwrapSchema } from 'elysia'
import { BusinessGroupSchema } from '../../components/schemas'

export const BusinessGroupsModel = {
  getBusinessGroupsQuery: t.Object({ Name: t.Optional(t.String({ example: 'Dupond' })) }),
  getBusinessGroupsResponse200: t.Array(BusinessGroupSchema),
  postBusinessGroupsBody: t.Object({ Name: t.Optional(t.String({ example: 'Client Durand' })) }),
  postBusinessGroupsResponse201: t.Object({ Id: t.Optional(t.String({ example: 'P1234' })) }),
  patchBusinessGroupsBody: t.Object({ Name: t.Optional(t.String({ example: 'Client Durand' })) }),
  getBusinessGroupsAllQuery: t.Object({ Name: t.Optional(t.String()) }),
  getBusinessGroupsAllResponse200: t.Array(BusinessGroupSchema),
  getBusinessGroupsByIdParams: t.Object({ id: t.String({ example: 'P18784' }) }),
  getBusinessGroupsByIdResponse200: t.Intersect([
    BusinessGroupSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
    t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
  ]),
  getBusinessGroupsByIdSpacesParams: t.Object({ id: t.String({ example: 'P18784' }) }),
  getBusinessGroupsByIdSpacesQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
    Type: t.Optional(
      t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
        example: 'private',
        default: undefined,
      }),
    ),
    RegistrationNumber: t.Optional(t.String({ example: '12345' })),
  }),
  getBusinessGroupsByIdSpacesResponse200: t.Array(
    t.Object({
      Id: t.Optional(t.String({ example: 'P12345' })),
      ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
      Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
      RegistrationNumber: t.Optional(t.String({ example: '123456' })),
      Type: t.Optional(
        t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
          example: 'company',
          default: undefined,
        }),
      ),
    }),
  ),
  deleteBusinessGroupsByIdSpacesBySpaceIdParams: t.Object({
    id: t.String({ example: 'P18784' }),
    spaceId: t.String({ example: 'P18784' }),
  }),
  postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdGuestInSpaceParams:
    t.Object({
      id: t.String({ example: 'P18784' }),
      spaceId: t.String({ example: 'P18784' }),
      personId: t.String({ example: 'P18784' }),
      folderId: t.String({ example: 'P18784' }),
    }),
  postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdGuestInSpaceBody:
    t.Object({
      Groups: t.Optional(
        t.UnionEnum(['tax', 'wealth management', 'legal'], {
          example: ['tax', 'legal'],
          default: undefined,
        }),
      ),
      Role: t.Optional(
        t.UnionEnum(['collaborator', 'manager'], { example: 'collaborator', default: undefined }),
      ),
    }),
  postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdGuestInSpaceResponse201:
    t.Object({ Id: t.Optional(t.String({ example: 'P1234' })) }),
  postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdSpacesParams:
    t.Object({
      id: t.String({ example: 'P18784' }),
      spaceId: t.String({ example: 'P18784' }),
      personId: t.String({ example: 'P18784' }),
      folderId: t.String({ example: 'P18784' }),
    }),
  postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdSpacesBody:
    t.Object({
      Logo: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'NIFHAZFA07GA=' })),
          Name: t.Optional(t.String({ example: 'toto.png' })),
        }),
      ),
      Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
      TemplateSpaceId: t.Optional(t.String({ example: 'PKOJOFOFKAOKF' })),
      Type: t.Optional(
        t.UnionEnum(['enterprise', 'company', 'association'], {
          example: 'company',
          default: undefined,
        }),
      ),
    }),
  postBusinessGroupsByIdSpacesBySpaceIdLegalEntitiesByPersonIdCustomersByFolderIdSpacesResponse201:
    t.Object({ Id: t.Optional(t.String({ example: 'P1234' })) }),
} as const

export type BusinessGroupsModel = {
  [k in keyof typeof BusinessGroupsModel]: UnwrapSchema<(typeof BusinessGroupsModel)[k]>
}
