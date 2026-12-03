import { Hono } from 'hono'
import {
  postV1beta1AttestorValidateAttestationOccurrenceHandler,
  getV1beta1NameHandler,
  putV1beta1NameHandler,
  deleteV1beta1NameHandler,
  getV1beta1ParentAttestorsHandler,
  postV1beta1ParentAttestorsHandler,
  getV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/:attestor:validateAttestationOccurrence',
    postV1beta1AttestorValidateAttestationOccurrenceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:name',
    putV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/attestors',
    getV1beta1ParentAttestorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/attestors',
    postV1beta1ParentAttestorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    getV1beta1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    postV1beta1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    postV1beta1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
