import { Hono } from 'hono'
import {
  getOauth21AuthorizeHandler,
  postOauth21CodeHandler,
  postOauth21FileUploadHandler,
  getOauth21FileUriHandler,
  getOauth21FilesIndexHandler,
  getOauth21FilesIssuedHandler,
  getOauth21FilesIdHandler,
  postOauth21PullDoctypeHandler,
  postOauth21PullIssuersHandler,
  postOauth21PullParametersHandler,
  postOauth21PullPulldocumentHandler,
  postOauth21RevokeHandler,
  postOauth21TokenHandler,
  getOauth21UserHandler,
  getOauth21XmlUriHandler,
  getOauth22FilesIssuedHandler,
  getOauth22XmlEaadhaarHandler,
} from '../routes'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/1/authorize',
    getOauth21AuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/1/code',
    postOauth21CodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/1/file/upload',
    postOauth21FileUploadHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/1/file/:uri',
    getOauth21FileUriHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/1/files/',
    getOauth21FilesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/1/files/issued',
    getOauth21FilesIssuedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/1/files/:id',
    getOauth21FilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/1/pull/doctype',
    postOauth21PullDoctypeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/1/pull/issuers',
    postOauth21PullIssuersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/1/pull/parameters',
    postOauth21PullParametersHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/1/pull/pulldocument',
    postOauth21PullPulldocumentHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/1/revoke',
    postOauth21RevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth2/1/token',
    postOauth21TokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/1/user',
    getOauth21UserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/1/xml/:uri',
    getOauth21XmlUriHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/2/files/issued',
    getOauth22FilesIssuedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth2/2/xml/eaadhaar',
    getOauth22XmlEaadhaarHandler(async (c) => { throw new Error('Not implemented') }),
  )
