import { Hono } from 'hono'
import {
  getCryptoCertificatekeypairsIndexHandler,
  postCryptoCertificatekeypairsIndexHandler,
  getCryptoCertificatekeypairsKpUuidIndexHandler,
  putCryptoCertificatekeypairsKpUuidIndexHandler,
  deleteCryptoCertificatekeypairsKpUuidIndexHandler,
  patchCryptoCertificatekeypairsKpUuidIndexHandler,
  getCryptoCertificatekeypairsKpUuidUsedByIndexHandler,
  getCryptoCertificatekeypairsKpUuidViewCertificateIndexHandler,
  getCryptoCertificatekeypairsKpUuidViewPrivateKeyIndexHandler,
  postCryptoCertificatekeypairsGenerateIndexHandler,
} from '../routes'

export const cryptoHandler = new Hono()
  .get(
    '/crypto/certificatekeypairs/',
    getCryptoCertificatekeypairsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crypto/certificatekeypairs/',
    postCryptoCertificatekeypairsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crypto/certificatekeypairs/:kp_uuid/',
    getCryptoCertificatekeypairsKpUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crypto/certificatekeypairs/:kp_uuid/',
    putCryptoCertificatekeypairsKpUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crypto/certificatekeypairs/:kp_uuid/',
    deleteCryptoCertificatekeypairsKpUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crypto/certificatekeypairs/:kp_uuid/',
    patchCryptoCertificatekeypairsKpUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crypto/certificatekeypairs/:kp_uuid/used_by/',
    getCryptoCertificatekeypairsKpUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crypto/certificatekeypairs/:kp_uuid/view_certificate/',
    getCryptoCertificatekeypairsKpUuidViewCertificateIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crypto/certificatekeypairs/:kp_uuid/view_private_key/',
    getCryptoCertificatekeypairsKpUuidViewPrivateKeyIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crypto/certificatekeypairs/generate/',
    postCryptoCertificatekeypairsGenerateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
