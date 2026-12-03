import { Hono } from 'hono'
import {
  getImagesHandler,
  postImagesHandler,
  deleteImagesHandler,
  getImagesByIdImageIdHandler,
  deleteImagesByIdImageIdHandler,
  getImagesByIdImageIdCheckHandler,
  getImagesByIdImageIdContentHandler,
  getImagesByIdImageIdContentFilesHandler,
  getImagesByIdImageIdContentJavaHandler,
  getImagesByIdImageIdContentCtypeHandler,
  getImagesByIdImageIdVulnHandler,
  getImagesByIdImageIdVulnVtypeHandler,
  getImagesImageDigestHandler,
  deleteImagesImageDigestHandler,
  getImagesImageDigestArtifactsFileContentSearchHandler,
  getImagesImageDigestArtifactsRetrievedFilesHandler,
  getImagesImageDigestArtifactsSecretSearchHandler,
  getImagesImageDigestCheckHandler,
  getImagesImageDigestContentHandler,
  getImagesImageDigestContentFilesHandler,
  getImagesImageDigestContentJavaHandler,
  getImagesImageDigestContentMalwareHandler,
  getImagesImageDigestContentCtypeHandler,
  getImagesImageDigestMetadataHandler,
  getImagesImageDigestMetadataMtypeHandler,
  getImagesImageDigestSbomsNativeHandler,
  getImagesImageDigestVulnHandler,
  getImagesImageDigestVulnVtypeHandler,
} from '../routes'

export const imagesHandler = new Hono()
  .get(
    '/images',
    getImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/images',
    postImagesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/images',
    deleteImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/by_id/:imageId',
    getImagesByIdImageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/images/by_id/:imageId',
    deleteImagesByIdImageIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/by_id/:imageId/check',
    getImagesByIdImageIdCheckHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/by_id/:imageId/content',
    getImagesByIdImageIdContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/by_id/:imageId/content/files',
    getImagesByIdImageIdContentFilesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/by_id/:imageId/content/java',
    getImagesByIdImageIdContentJavaHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/by_id/:imageId/content/:ctype',
    getImagesByIdImageIdContentCtypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/by_id/:imageId/vuln',
    getImagesByIdImageIdVulnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/by_id/:imageId/vuln/:vtype',
    getImagesByIdImageIdVulnVtypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest',
    getImagesImageDigestHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/images/:imageDigest',
    deleteImagesImageDigestHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/artifacts/file_content_search',
    getImagesImageDigestArtifactsFileContentSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/artifacts/retrieved_files',
    getImagesImageDigestArtifactsRetrievedFilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/artifacts/secret_search',
    getImagesImageDigestArtifactsSecretSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/check',
    getImagesImageDigestCheckHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/content',
    getImagesImageDigestContentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/content/files',
    getImagesImageDigestContentFilesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/content/java',
    getImagesImageDigestContentJavaHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/content/malware',
    getImagesImageDigestContentMalwareHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/content/:ctype',
    getImagesImageDigestContentCtypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/metadata',
    getImagesImageDigestMetadataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/metadata/:mtype',
    getImagesImageDigestMetadataMtypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/sboms/native',
    getImagesImageDigestSbomsNativeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/vuln',
    getImagesImageDigestVulnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/images/:imageDigest/vuln/:vtype',
    getImagesImageDigestVulnVtypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
