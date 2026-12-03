import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { MessageBodyWorkersSchema, MultiPartSchema, ParameterizedHeaderSchema } from '../components'

export const circularHandler = new Hono().put(
  '/circular',
  describeRoute({
    responses: {
      '200': { description: 'Successfully processed.' },
      '400': {
        description: 'Invalid payload. This can be due to invalid headers or form-data params.',
      },
      '401': {
        description:
          'Permissions error. The Authorization header may be missing, the value may be invalid or the associated organization/user does not have permission to modify the specified typename.',
      },
      '500': {
        description:
          'Server error. Something unexpected happened while processing the request. Try again later.',
      },
    },
  }),
  validator('header', z.object({ authorization: z.string() })),
  validator(
    'form',
    z.object({
      file: z
        .object({
          contentDisposition: z
            .object({
              type: z.string().exactOptional(),
              parameters: z.record(z.string(), z.string()).exactOptional(),
              fileName: z.string().exactOptional(),
              creationDate: z.iso.datetime({ offset: true }).exactOptional(),
              modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
              readDate: z.iso.datetime({ offset: true }).exactOptional(),
              size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            })
            .exactOptional(),
          entity: z.object({}).exactOptional(),
          headers: z
            .looseObject({ empty: z.stringbool().exactOptional() })
            .refine((val) =>
              Object.entries(val).every(
                ([key, value]) =>
                  ['empty'].includes(key) ||
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .safeParse(value).success,
              ),
            )
            .exactOptional(),
          mediaType: z
            .object({
              type: z.string().exactOptional(),
              subtype: z.string().exactOptional(),
              parameters: z.record(z.string(), z.string()).exactOptional(),
              wildcardType: z.stringbool().exactOptional(),
              wildcardSubtype: z.stringbool().exactOptional(),
            })
            .exactOptional(),
          messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
          parent: z
            .object({
              contentDisposition: z
                .object({
                  type: z.string().exactOptional(),
                  parameters: z.record(z.string(), z.string()).exactOptional(),
                  fileName: z.string().exactOptional(),
                  creationDate: z.iso.datetime({ offset: true }).exactOptional(),
                  modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
                  readDate: z.iso.datetime({ offset: true }).exactOptional(),
                  size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                })
                .exactOptional(),
              entity: z.object({}).exactOptional(),
              headers: z
                .looseObject({ empty: z.stringbool().exactOptional() })
                .refine((val) =>
                  Object.entries(val).every(
                    ([key, value]) =>
                      ['empty'].includes(key) ||
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.string()),
                        )
                        .safeParse(value).success,
                  ),
                )
                .exactOptional(),
              mediaType: z
                .object({
                  type: z.string().exactOptional(),
                  subtype: z.string().exactOptional(),
                  parameters: z.record(z.string(), z.string()).exactOptional(),
                  wildcardType: z.stringbool().exactOptional(),
                  wildcardSubtype: z.stringbool().exactOptional(),
                })
                .exactOptional(),
              messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
              parent: MultiPartSchema.exactOptional(),
              providers: z.object({}).exactOptional(),
              bodyParts: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      contentDisposition: z
                        .object({
                          type: z.string().exactOptional(),
                          parameters: z.record(z.string(), z.string()).exactOptional(),
                          fileName: z.string().exactOptional(),
                          creationDate: z.iso.datetime({ offset: true }).exactOptional(),
                          modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
                          readDate: z.iso.datetime({ offset: true }).exactOptional(),
                          size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                        })
                        .exactOptional(),
                      entity: z.object({}).exactOptional(),
                      headers: z
                        .looseObject({ empty: z.stringbool().exactOptional() })
                        .refine((val) =>
                          Object.entries(val).every(
                            ([key, value]) =>
                              ['empty'].includes(key) ||
                              z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.string()),
                                )
                                .safeParse(value).success,
                          ),
                        )
                        .exactOptional(),
                      mediaType: z
                        .object({
                          type: z.string().exactOptional(),
                          subtype: z.string().exactOptional(),
                          parameters: z.record(z.string(), z.string()).exactOptional(),
                          wildcardType: z.stringbool().exactOptional(),
                          wildcardSubtype: z.stringbool().exactOptional(),
                        })
                        .exactOptional(),
                      messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
                      parent: MultiPartSchema.exactOptional(),
                      providers: z.object({}).exactOptional(),
                      parameterizedHeaders: z
                        .looseObject({ empty: z.stringbool().exactOptional() })
                        .refine((val) =>
                          Object.entries(val).every(
                            ([key, value]) =>
                              ['empty'].includes(key) ||
                              z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(ParameterizedHeaderSchema),
                                )
                                .safeParse(value).success,
                          ),
                        )
                        .exactOptional(),
                    }),
                  ),
                )
                .exactOptional(),
              parameterizedHeaders: z
                .looseObject({ empty: z.stringbool().exactOptional() })
                .refine((val) =>
                  Object.entries(val).every(
                    ([key, value]) =>
                      ['empty'].includes(key) ||
                      z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(ParameterizedHeaderSchema),
                        )
                        .safeParse(value).success,
                  ),
                )
                .exactOptional(),
            })
            .exactOptional(),
          providers: z.object({}).exactOptional(),
          name: z.string().exactOptional(),
          value: z.string().exactOptional(),
          formDataContentDisposition: z
            .object({
              type: z.string().exactOptional(),
              parameters: z.record(z.string(), z.string()).exactOptional(),
              fileName: z.string().exactOptional(),
              creationDate: z.iso.datetime({ offset: true }).exactOptional(),
              modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
              readDate: z.iso.datetime({ offset: true }).exactOptional(),
              size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          simple: z.stringbool().exactOptional(),
          parameterizedHeaders: z
            .looseObject({ empty: z.stringbool().exactOptional() })
            .refine((val) =>
              Object.entries(val).every(
                ([key, value]) =>
                  ['empty'].includes(key) ||
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(ParameterizedHeaderSchema),
                    )
                    .safeParse(value).success,
              ),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
          examples: ['file=@2018-report.pdf'],
        })
        .exactOptional(),
      typename: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
