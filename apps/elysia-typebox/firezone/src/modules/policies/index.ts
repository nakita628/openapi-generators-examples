import { Elysia, t } from 'elysia'
import {
  PaginationMetadataSchema,
  PolicySchema,
  PolicyConditionSchema,
  PolicyCreateParamsSchema,
  PolicyCreateRequestSchema,
  PolicyListResponseSchema,
  PolicyPostureAndSchema,
  PolicyPostureLeafSchema,
  PolicyPostureNodeSchema,
  PolicyPostureNotSchema,
  PolicyPostureOrSchema,
  PolicyResponseSchema,
  PolicyUpdateParamsSchema,
  PolicyUpdateRequestSchema,
} from '../../components/schemas'
import { PoliciesModel } from './model'

export const policies = new Elysia()
  .model({
    PaginationMetadata: PaginationMetadataSchema,
    Policy: PolicySchema,
    PolicyCondition: PolicyConditionSchema,
    PolicyCreateParams: PolicyCreateParamsSchema,
    PolicyCreateRequest: PolicyCreateRequestSchema,
    PolicyListResponse: PolicyListResponseSchema,
    PolicyPostureAnd: PolicyPostureAndSchema,
    PolicyPostureLeaf: PolicyPostureLeafSchema,
    PolicyPostureNode: PolicyPostureNodeSchema,
    PolicyPostureNot: PolicyPostureNotSchema,
    PolicyPostureOr: PolicyPostureOrSchema,
    PolicyResponse: PolicyResponseSchema,
    PolicyUpdateParams: PolicyUpdateParamsSchema,
    PolicyUpdateRequest: PolicyUpdateRequestSchema,
  })
  .get('/policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.PortalAPIPolicyControllerShowParams,
    response: {
      200: 'PolicyResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Policies'],
      summary: 'Show Policy',
      operationId: 'PortalAPI.PolicyController.show',
    },
  })
  .put('/policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.PortalAPIPolicyControllerUpdateParams,
    body: 'PolicyUpdateRequest',
    response: {
      200: 'PolicyResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Policies'],
      summary: 'Update a Policy',
      description:
        'Updates a Policy.\n\nA Policy is enabled or disabled through the `is_disabled` field. Disabling a Policy stops it granting access without deleting it.\n\nSet `policy.postures` to replace the entire device posture expression.\nOmit it to preserve existing postures. Send `{"policy":{"postures":null}}`\nto remove the posture requirement; clearing is allowed even after an\naccount downgrade. Other policy attributes, including `conditions`, are\nunchanged when omitted. Conditions and postures must both hold.\n\nNon-empty `conditions` require the `policy_conditions` entitlement or\nreturn 403. Sending an empty list to remove them is allowed even after\nan account downgrade.\n\nNon-null postures require the `device_posture` entitlement (Enterprise)\nor return 403. Invalid expressions return 422 with a path in\n`validation_errors.postures`. See `PolicyPostureNode` for the expression\ngrammar, complete field catalog, operator types, platform behavior, and\nlimits. `GET /posture_fields` lists the same fields as structured data.\nChanging postures revokes this policy\'s active authorizations,\ninterrupting affected connections until they are reauthorized.\n',
      operationId: 'PortalAPI.PolicyController.update',
    },
  })
  .delete('/policies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.PortalAPIPolicyControllerDeleteParams,
    response: {
      200: 'PolicyResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Policies'],
      summary: 'Delete a Policy',
      operationId: 'PortalAPI.PolicyController.delete',
    },
  })
  .patch('/policies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.PortalAPIPolicyControllerUpdate2Params,
    body: 'PolicyUpdateRequest',
    response: {
      200: 'PolicyResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Policies'],
      summary: 'Update a Policy',
      description:
        'Updates a Policy.\n\nA Policy is enabled or disabled through the `is_disabled` field. Disabling a Policy stops it granting access without deleting it.\n\nSet `policy.postures` to replace the entire device posture expression.\nOmit it to preserve existing postures. Send `{"policy":{"postures":null}}`\nto remove the posture requirement; clearing is allowed even after an\naccount downgrade. Other policy attributes, including `conditions`, are\nunchanged when omitted. Conditions and postures must both hold.\n\nNon-empty `conditions` require the `policy_conditions` entitlement or\nreturn 403. Sending an empty list to remove them is allowed even after\nan account downgrade.\n\nNon-null postures require the `device_posture` entitlement (Enterprise)\nor return 403. Invalid expressions return 422 with a path in\n`validation_errors.postures`. See `PolicyPostureNode` for the expression\ngrammar, complete field catalog, operator types, platform behavior, and\nlimits. `GET /posture_fields` lists the same fields as structured data.\nChanging postures revokes this policy\'s active authorizations,\ninterrupting affected connections until they are reauthorized.\n',
      operationId: 'PortalAPI.PolicyController.update (2)',
    },
  })
  .get('/policies', ({ query }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.PortalAPIPolicyControllerIndexQuery,
    response: {
      200: 'PolicyListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Policies'],
      summary: 'List Policies',
      operationId: 'PortalAPI.PolicyController.index',
    },
  })
  .post('/policies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PolicyCreateRequest',
    response: {
      201: 'PolicyResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Policies'],
      summary: 'Create Policy',
      description:
        'Creates a Policy.\n\nA Policy is enabled by default. Pass `is_disabled: true` to create it disabled, so it grants no access until enabled.\n\nEnterprise accounts with the `device_posture` entitlement can include\n`policy.postures`, a boolean expression of `and`, `or`, `not`, and typed\nprovider-field comparisons. Postures and all `policy.conditions` must hold\ntogether. For example:\n\n```json\n{"policy": {"group_id": "00000000-0000-0000-0000-000000000001",\n  "resource_id": "00000000-0000-0000-0000-000000000002",\n  "postures": {"and": [\n    {"field": "intune.enrolled", "op": "is", "value": true},\n    {"field": "intune.compliance_state", "op": "is", "value": "compliant"}\n  ]}}}\n```\n\nNon-empty `conditions` without the `policy_conditions` entitlement return\n403. Omit `postures` or use null for no posture requirement. Non-null\npostures without the entitlement return 403. Invalid expressions return 422 with\ndetails in `validation_errors.postures`. See `PolicyPostureNode` for the\ncomplete field catalog, operator types, platform behavior, and limits.\n`GET /posture_fields` lists the same fields as structured data.\n',
      operationId: 'PortalAPI.PolicyController.create',
    },
  })
