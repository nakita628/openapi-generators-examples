import { Hono } from 'hono'
import {
  postApiStorageProfileSystemProfilesHandler,
  putApiStorageProfileSystemProfilesSchemaHandler,
  getApiStorageProfileSystemProfilesProfileIdHandler,
  deleteApiStorageProfileSystemProfilesProfileIdHandler,
  patchApiStorageProfileSystemProfilesProfileIdHandler,
  getApiStorageProfileSystemProfilesProfileIdAddressesHandler,
  postApiStorageProfileSystemProfilesProfileIdAddressesHandler,
  getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskHandler,
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler,
  deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler,
  patchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler,
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskHandler,
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdHandler,
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskHandler,
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler,
  postApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler,
  deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler,
  patchApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler,
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskHandler,
  getApiStorageProfileSystemProfilesProfileIdUnmaskHandler,
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdHandler,
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskHandler,
  postApiStorageProfileSystemProspectsHandler,
  getApiStorageProfileSystemProspectsProspectIdHandler,
  deleteApiStorageProfileSystemProspectsProspectIdHandler,
  patchApiStorageProfileSystemProspectsProspectIdHandler,
  getApiStorageProfileSystemProspectsProspectIdUnmaskHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/storage/profile-system/profiles',
    postApiStorageProfileSystemProfilesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/storage/profile-system/profiles/schema',
    putApiStorageProfileSystemProfilesSchemaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId',
    getApiStorageProfileSystemProfilesProfileIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId',
    deleteApiStorageProfileSystemProfilesProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId',
    patchApiStorageProfileSystemProfilesProfileIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    getApiStorageProfileSystemProfilesProfileIdAddressesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    postApiStorageProfileSystemProfilesProfileIdAddressesHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/unmask',
    getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    patchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/unmask',
    getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId',
    getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId/unmask',
    getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    getApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    postApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    patchApiStorageProfileSystemProfilesProfileIdPurchaseInfoHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info/unmask',
    getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/unmask',
    getApiStorageProfileSystemProfilesProfileIdUnmaskHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId',
    getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId/unmask',
    getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/storage/profile-system/prospects',
    postApiStorageProfileSystemProspectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId',
    getApiStorageProfileSystemProspectsProspectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/storage/profile-system/prospects/:prospectId',
    deleteApiStorageProfileSystemProspectsProspectIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/storage/profile-system/prospects/:prospectId',
    patchApiStorageProfileSystemProspectsProspectIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId/unmask',
    getApiStorageProfileSystemProspectsProspectIdUnmaskHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
