import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  DistributionLevelIdSchema,
  ExtendedGalaxySchema,
  ExtendsUUIDSchema,
  GalaxySchema,
  GalaxyClusterSchema,
  GalaxyClusterAuthorsSchema,
  GalaxyClusterDescriptionSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterNoIdSchema,
  GalaxyClusterNoIdWithGalaxySchema,
  GalaxyClusterSourceSchema,
  GalaxyClusterTypeSchema,
  GalaxyClusterValueSchema,
  GalaxyClusterVersionSchema,
  GalaxyDescriptionSchema,
  GalaxyElementSchema,
  GalaxyElementIdSchema,
  GalaxyElementKeySchema,
  GalaxyElementValueSchema,
  GalaxyIdSchema,
  GalaxyMispFormatSchema,
  GalaxyNameSchema,
  GalaxyNamespaceSchema,
  GalaxyTypeSchema,
  GalaxyValueSearchFilterSchema,
  GalaxyVersionSchema,
  IconSchema,
  ImportGalaxyClusterItemSchema,
  IsDefaultSchema,
  IsLockedSchema,
  NotFoundApiErrorSchema,
  OrganisationIdSchema,
  PublishedFlagSchema,
  SharingGroupIdSchema,
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
  SoftDeletedFlagSchema,
  TagNameSchema,
  UUIDSchema,
  UnauthorizedApiErrorSchema,
} from '../../components/schemas'
import { GalaxiesModel } from './model'

export const galaxies = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    DistributionLevelId: DistributionLevelIdSchema,
    ExtendedGalaxy: ExtendedGalaxySchema,
    ExtendsUUID: ExtendsUUIDSchema,
    Galaxy: GalaxySchema,
    GalaxyCluster: GalaxyClusterSchema,
    GalaxyClusterAuthors: GalaxyClusterAuthorsSchema,
    GalaxyClusterDescription: GalaxyClusterDescriptionSchema,
    GalaxyClusterId: GalaxyClusterIdSchema,
    GalaxyClusterNoId: GalaxyClusterNoIdSchema,
    GalaxyClusterNoIdWithGalaxy: GalaxyClusterNoIdWithGalaxySchema,
    GalaxyClusterSource: GalaxyClusterSourceSchema,
    GalaxyClusterType: GalaxyClusterTypeSchema,
    GalaxyClusterValue: GalaxyClusterValueSchema,
    GalaxyClusterVersion: GalaxyClusterVersionSchema,
    GalaxyDescription: GalaxyDescriptionSchema,
    GalaxyElement: GalaxyElementSchema,
    GalaxyElementId: GalaxyElementIdSchema,
    GalaxyElementKey: GalaxyElementKeySchema,
    GalaxyElementValue: GalaxyElementValueSchema,
    GalaxyId: GalaxyIdSchema,
    GalaxyMispFormat: GalaxyMispFormatSchema,
    GalaxyName: GalaxyNameSchema,
    GalaxyNamespace: GalaxyNamespaceSchema,
    GalaxyType: GalaxyTypeSchema,
    GalaxyValueSearchFilter: GalaxyValueSearchFilterSchema,
    GalaxyVersion: GalaxyVersionSchema,
    Icon: IconSchema,
    ImportGalaxyClusterItem: ImportGalaxyClusterItemSchema,
    IsDefault: IsDefaultSchema,
    IsLocked: IsLockedSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    OrganisationId: OrganisationIdSchema,
    PublishedFlag: PublishedFlagSchema,
    SharingGroupId: SharingGroupIdSchema,
    SharingGroupIntId: SharingGroupIntIdSchema,
    SharingGroupUuidId: SharingGroupUuidIdSchema,
    SoftDeletedFlag: SoftDeletedFlagSchema,
    TagName: TagNameSchema,
    UUID: UUIDSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
  })
  .get('/galaxies', () => { throw new Error('Not implemented') }, {
    response: {
      200: GalaxiesModel.getGalaxiesResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Galaxies'], summary: 'Get galaxies', operationId: 'getGalaxies' },
  })
  .post('/galaxies', ({ body }) => { throw new Error('Not implemented') }, {
    body: GalaxiesModel.searchGalaxiesBody,
    response: {
      200: GalaxiesModel.searchGalaxiesResponse200,
      403: 'UnauthorizedApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Galaxies'], summary: 'Search galaxies', operationId: 'searchGalaxies' },
  })
  .get('/galaxies/view/:galaxyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GalaxiesModel.getGalaxyByIdParams,
    response: { 200: 'ExtendedGalaxy', 403: 'UnauthorizedApiError', default: 'ApiError' },
    detail: { tags: ['Galaxies'], summary: 'Get galaxy by ID', operationId: 'getGalaxyById' },
  })
  .post('/galaxies/update', () => { throw new Error('Not implemented') }, {
    response: {
      200: GalaxiesModel.updateGalaxiesResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Galaxies'],
      summary: 'Force update the galaxies with the galaxy json definitions',
      operationId: 'updateGalaxies',
    },
  })
  .delete('/galaxies/delete/:galaxyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GalaxiesModel.deleteGalaxyParams,
    response: {
      200: GalaxiesModel.deleteGalaxyResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Galaxies'], summary: 'Delete a galaxy', operationId: 'deleteGalaxy' },
  })
  .post('/galaxies/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: GalaxiesModel.importGalaxyClusterBody,
    response: {
      200: GalaxiesModel.importGalaxyClusterResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Galaxies'],
      summary: 'Import a galaxy cluster',
      operationId: 'importGalaxyCluster',
    },
  })
  .post('/galaxies/export/:galaxyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GalaxiesModel.exportGalaxyClustersParams,
    body: GalaxiesModel.exportGalaxyClustersBody,
    response: {
      200: GalaxiesModel.exportGalaxyClustersResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Galaxies'],
      summary: 'Export galaxy clusters',
      operationId: 'exportGalaxyClusters',
    },
  })
  .post(
    '/galaxies/attachCluster/:attachTargetId/:attachTargetType/local::local',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: GalaxiesModel.attachGalaxyClusterParams,
      body: GalaxiesModel.attachGalaxyClusterBody,
      response: {
        200: GalaxiesModel.attachGalaxyClusterResponse200,
        403: 'UnauthorizedApiError',
        404: 'NotFoundApiError',
        default: 'ApiError',
      },
      detail: {
        tags: ['Galaxies'],
        summary: 'Attach the galaxy cluster tag a given entity',
        operationId: 'attachGalaxyCluster',
      },
    },
  )
