import { Elysia, t } from 'elysia'
import {
  ImageOptionSchema,
  ImageTypeSchema,
  LibraryOptionInfoDtoSchema,
  LibraryOptionsResultDtoSchema,
  LibraryTypeOptionsDtoSchema,
} from '../../components/schemas'
import { LibrariesModel } from './model'

export const libraries = new Elysia()
  .model({
    ImageOption: ImageOptionSchema,
    ImageType: ImageTypeSchema,
    LibraryOptionInfoDto: LibraryOptionInfoDtoSchema,
    LibraryOptionsResultDto: LibraryOptionsResultDtoSchema,
    LibraryTypeOptionsDto: LibraryTypeOptionsDtoSchema,
  })
  .get('/Libraries/AvailableOptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibrariesModel.GetLibraryOptionsInfoQuery,
    response: { 200: 'LibraryOptionsResultDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Gets the library options info.',
      operationId: 'GetLibraryOptionsInfo',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    },
  })
