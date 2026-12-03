import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AttributeValueSchema,
  DefaultPlacementAttributeMapSchema,
  DeviceTemplateMapSchema,
  TagValueSchema,
} from '../components'

export const projectsHandler = new Hono()
  .put(
    '/projects/:projectName/placements/:placementName/devices/:deviceTemplateName',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
        placementName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
        deviceTemplateName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        deviceId: Type.String({
          minLength: 1,
          maxLength: 32,
          description:
            'The ID of the physical device to be associated with the given placement in the project. Note that a mandatory 4 character prefix is required for all <code>deviceId</code> values.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectName/placements/:placementName/devices/:deviceTemplateName',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
        placementName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
        deviceTemplateName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectName/placements',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectName/placements',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        placementName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 128,
          description: 'The name of the placement to be created.',
        }),
        attributes: Type.Optional(
          Type.Record(Type.String(), AttributeValueSchema, {
            description:
              'Optional user-defined key/value pairs providing contextual data (such as location or function) for the placement.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        projectName: Type.String({
          pattern: '^[0-9A-Za-z_-]+$',
          minLength: 1,
          maxLength: 128,
          description: 'The name of the project to create.',
        }),
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 500,
            description: 'An optional description for the project.',
          }),
        ),
        placementTemplate: Type.Optional(
          Type.Object(
            {
              defaultAttributes: Type.Optional(
                Type.Intersect([
                  DefaultPlacementAttributeMapSchema,
                  Type.Any({
                    description:
                      'The default attributes (key/value pairs) to be applied to all placements using this template.',
                  }),
                ]),
              ),
              deviceTemplates: Type.Optional(
                Type.Intersect([
                  DeviceTemplateMapSchema,
                  Type.Any({
                    description:
                      'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
                  }),
                ]),
              ),
            },
            { description: 'An object defining the template for a placement.' },
          ),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'Optional tags (metadata key/value pairs) to be associated with the project. For example, <code>{ {"key1": "value1", "key2": "value2"} }</code>. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS Tagging Strategies</a>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectName/placements/:placementName',
    tbValidator(
      'param',
      Type.Object({
        placementName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectName/placements/:placementName',
    tbValidator(
      'param',
      Type.Object({
        placementName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Record(Type.String(), AttributeValueSchema, {
            description:
              'The user-defined object of attributes used to update the placement. The maximum number of key/value pairs is 50.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectName/placements/:placementName',
    tbValidator(
      'param',
      Type.Object({
        placementName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectName',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectName',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 500,
            description: 'An optional user-defined description for the project.',
          }),
        ),
        placementTemplate: Type.Optional(
          Type.Object(
            {
              defaultAttributes: Type.Optional(
                Type.Intersect([
                  DefaultPlacementAttributeMapSchema,
                  Type.Any({
                    description:
                      'The default attributes (key/value pairs) to be applied to all placements using this template.',
                  }),
                ]),
              ),
              deviceTemplates: Type.Optional(
                Type.Intersect([
                  DeviceTemplateMapSchema,
                  Type.Any({
                    description:
                      'An object specifying the <a>DeviceTemplate</a> for all placements using this (<a>PlacementTemplate</a>) template.',
                  }),
                ]),
              ),
            },
            { description: 'An object defining the template for a placement.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectName',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectName/placements/:placementName/devices',
    tbValidator(
      'param',
      Type.Object({
        projectName: Type.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 128 }),
        placementName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
