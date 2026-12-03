import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PolicyResponseSchema,
  PolicyCreateRequestSchema,
  PolicyUpdateRequestSchema,
  ProblemDetailsSchema,
  ValidationProblemDetailsSchema,
  PolicyListResponseSchema,
} from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies/:id',
    describeRoute({
      operationId: 'PortalAPI.PolicyController.show',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyResponseSchema)),
            },
          },
          description: 'Policy Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Show Policy',
      tags: ['Policies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:id',
    describeRoute({
      description:
        'Updates a Policy.\n\nA Policy is enabled or disabled through the `is_disabled` field. Disabling a Policy stops it granting access without deleting it.\n\nSet `policy.postures` to replace the entire device posture expression.\nOmit it to preserve existing postures. Send `{"policy":{"postures":null}}`\nto remove the posture requirement; clearing is allowed even after an\naccount downgrade. Other policy attributes, including `conditions`, are\nunchanged when omitted. Conditions and postures must both hold.\n\nNon-empty `conditions` require the `policy_conditions` entitlement or\nreturn 403. Sending an empty list to remove them is allowed even after\nan account downgrade.\n\nNon-null postures require the `device_posture` entitlement (Enterprise)\nor return 403. Invalid expressions return 422 with a path in\n`validation_errors.postures`. See `PolicyPostureNode` for the expression\ngrammar, complete field catalog, operator types, platform behavior, and\nlimits. `GET /posture_fields` lists the same fields as structured data.\nChanging postures revokes this policy\'s active authorizations,\ninterrupting affected connections until they are reauthorized.\n',
      operationId: 'PortalAPI.PolicyController.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyResponseSchema)),
            },
          },
          description: 'Policy Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update a Policy',
      tags: ['Policies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PolicyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:id',
    describeRoute({
      operationId: 'PortalAPI.PolicyController.delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyResponseSchema)),
            },
          },
          description: 'Policy Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Delete a Policy',
      tags: ['Policies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:id',
    describeRoute({
      description:
        'Updates a Policy.\n\nA Policy is enabled or disabled through the `is_disabled` field. Disabling a Policy stops it granting access without deleting it.\n\nSet `policy.postures` to replace the entire device posture expression.\nOmit it to preserve existing postures. Send `{"policy":{"postures":null}}`\nto remove the posture requirement; clearing is allowed even after an\naccount downgrade. Other policy attributes, including `conditions`, are\nunchanged when omitted. Conditions and postures must both hold.\n\nNon-empty `conditions` require the `policy_conditions` entitlement or\nreturn 403. Sending an empty list to remove them is allowed even after\nan account downgrade.\n\nNon-null postures require the `device_posture` entitlement (Enterprise)\nor return 403. Invalid expressions return 422 with a path in\n`validation_errors.postures`. See `PolicyPostureNode` for the expression\ngrammar, complete field catalog, operator types, platform behavior, and\nlimits. `GET /posture_fields` lists the same fields as structured data.\nChanging postures revokes this policy\'s active authorizations,\ninterrupting affected connections until they are reauthorized.\n',
      operationId: 'PortalAPI.PolicyController.update (2)',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyResponseSchema)),
            },
          },
          description: 'Policy Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Update a Policy',
      tags: ['Policies'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PolicyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies',
    describeRoute({
      operationId: 'PortalAPI.PolicyController.index',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyListResponseSchema)),
            },
          },
          description: 'Policy Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'List Policies',
      tags: ['Policies'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          resource_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    describeRoute({
      description:
        'Creates a Policy.\n\nA Policy is enabled by default. Pass `is_disabled: true` to create it disabled, so it grants no access until enabled.\n\nEnterprise accounts with the `device_posture` entitlement can include\n`policy.postures`, a boolean expression of `and`, `or`, `not`, and typed\nprovider-field comparisons. Postures and all `policy.conditions` must hold\ntogether. For example:\n\n```json\n{"policy": {"group_id": "00000000-0000-0000-0000-000000000001",\n  "resource_id": "00000000-0000-0000-0000-000000000002",\n  "postures": {"and": [\n    {"field": "intune.enrolled", "op": "is", "value": true},\n    {"field": "intune.compliance_state", "op": "is", "value": "compliant"}\n  ]}}}\n```\n\nNon-empty `conditions` without the `policy_conditions` entitlement return\n403. Omit `postures` or use null for no posture requirement. Non-null\npostures without the entitlement return 403. Invalid expressions return 422 with\ndetails in `validation_errors.postures`. See `PolicyPostureNode` for the\ncomplete field catalog, operator types, platform behavior, and limits.\n`GET /posture_fields` lists the same fields as structured data.\n',
      operationId: 'PortalAPI.PolicyController.create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PolicyResponseSchema)),
            },
          },
          description: 'Policy Response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request body failed validation.',
                status: 422,
                title: 'Unprocessable Content',
                type: 'about:blank',
                validation_errors: { name: ["can't be blank"] },
              },
              schema: resolver(Schema.toStandardSchemaV1(ValidationProblemDetailsSchema)),
            },
          },
          description: 'Unprocessable Content',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Create Policy',
      tags: ['Policies'],
    }),
    validator('json', Schema.toStandardSchemaV1(PolicyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
