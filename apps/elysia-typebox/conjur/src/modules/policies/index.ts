import { Elysia, t } from 'elysia'
import { PoliciesModel } from './model'

export const policies = new Elysia()
  .put('/policies/:account/policy/:identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.replacePolicyParams,
    headers: PoliciesModel.replacePolicyHeaders,
    response: {
      201: PoliciesModel.replacePolicyResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['policies'],
      summary: 'Loads or replaces a Conjur policy document.',
      description:
        'Loads or replaces a Conjur policy document.\n\n**Any policy data which already exists on the server but is not\nexplicitly specified in the new policy file will be deleted!**.\n',
      operationId: 'replacePolicy',
      security: [{ conjurAuth: [] }],
    },
  })
  .post('/policies/:account/policy/:identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.loadPolicyParams,
    headers: PoliciesModel.loadPolicyHeaders,
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['policies'],
      summary: 'Adds data to the existing Conjur policy.',
      description:
        'Adds data to the existing Conjur policy. Deletions are not allowed.\nAny policy objects that exist on the server but are omitted from the\npolicy file will not be deleted and any explicit deletions in the policy file will result in an error.\n\n##### Permissions required\n\n`create` privilege on the policy."\n',
      operationId: 'loadPolicy',
      security: [{ conjurAuth: [] }],
    },
  })
  .patch('/policies/:account/policy/:identifier', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.updatePolicyParams,
    headers: PoliciesModel.updatePolicyHeaders,
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['policies'],
      summary: 'Modifies an existing Conjur policy.',
      description:
        'Modifies an existing Conjur policy. Data may be explicitly deleted using\nthe `!delete`, `!revoke`, and `!deny` statements. Unlike `replace` mode,\nno data is ever implicitly deleted.\n\n##### Permissions required\n',
      operationId: 'updatePolicy',
      security: [{ conjurAuth: [] }],
    },
  })
