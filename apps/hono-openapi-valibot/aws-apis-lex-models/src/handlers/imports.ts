import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  InternalFailureExceptionSchema,
  BadRequestExceptionSchema,
  GetImportResponseSchema,
  TagSchema,
  StartImportResponseSchema,
} from '../components'

export const importsHandler = new Hono()
  .get(
    '/imports/:importId',
    describeRoute({
      operationId: 'GetImport',
      description:
        'Gets information about an import job started with the <code>StartImport</code> operation.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetImportResponseSchema) } },
        },
        '480': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '481': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator('param', v.object({ importId: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/',
    describeRoute({
      operationId: 'StartImport',
      description: 'Starts a job to import a resource to Amazon Lex.',
      responses: {
        '201': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartImportResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        payload: v.pipe(
          v.string(),
          v.description(
            'A zip archive in binary format. The archive should contain one file, a JSON file containing the resource to import. The resource should match the type specified in the <code>resourceType</code> field.',
          ),
        ),
        resourceType: v.pipe(
          v.picklist(['BOT', 'INTENT', 'SLOT_TYPE']),
          v.description(
            '<p>Specifies the type of resource to export. Each resource also exports any resources that it depends on. </p> <ul> <li> <p>A bot exports dependent intents.</p> </li> <li> <p>An intent exports dependent slot types.</p> </li> </ul>',
          ),
        ),
        mergeStrategy: v.pipe(
          v.picklist(['OVERWRITE_LATEST', 'FAIL_ON_CONFLICT']),
          v.description(
            '<p>Specifies the action that the <code>StartImport</code> operation should take when there is an existing resource with the same name.</p> <ul> <li> <p>FAIL_ON_CONFLICT - The import operation is stopped on the first conflict between a resource in the import file and an existing resource. The name of the resource causing the conflict is in the <code>failureReason</code> field of the response to the <code>GetImport</code> operation.</p> <p>OVERWRITE_LATEST - The import operation proceeds even if there is a conflict with an existing resource. The $LASTEST version of the existing resource is overwritten with the data from the import file.</p> </li> </ul>',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              "A list of tags to add to the imported bot. You can only add tags when you import a bot, you can't add tags to an intent or slot type.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
