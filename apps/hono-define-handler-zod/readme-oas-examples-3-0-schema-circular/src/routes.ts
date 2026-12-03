import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ContentDispositionSchema = z.object({
  type: z.string().exactOptional(),
  parameters: z.record(z.string(), z.string()).exactOptional(),
  fileName: z.string().exactOptional(),
  creationDate: z.iso.datetime({ offset: true }).exactOptional(),
  modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
  readDate: z.iso.datetime({ offset: true }).exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ContentDisposition = z.infer<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = z.object({})

export type MessageBodyWorkers = z.infer<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = z.object({
  value: z.string().exactOptional(),
  parameters: z.record(z.string(), z.string()).exactOptional(),
})

export type ParameterizedHeader = z.infer<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition?: z.infer<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: string[] }
  mediaType?: {
    type?: string
    subtype?: string
    parameters?: { [key: string]: string }
    wildcardType?: boolean
    wildcardSubtype?: boolean
  }
  messageBodyWorkers?: z.infer<typeof MessageBodyWorkersSchema>
  parent?: z.infer<typeof MultiPartSchema>
  providers?: { [key: string]: unknown }
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: z.infer<typeof ParameterizedHeaderSchema>[]
  }
}

export const BodyPartSchema: z.ZodType<BodyPartType> = z.object({
  contentDisposition: ContentDispositionSchema.exactOptional(),
  entity: z.object({}).exactOptional(),
  headers: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['empty'].includes(key) || z.array(z.string()).safeParse(value).success,
      ),
    )
    .exactOptional(),
  mediaType: z
    .object({
      type: z.string().exactOptional(),
      subtype: z.string().exactOptional(),
      parameters: z.record(z.string(), z.string()).exactOptional(),
      wildcardType: z.boolean().exactOptional(),
      wildcardSubtype: z.boolean().exactOptional(),
    })
    .exactOptional(),
  messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
  parent: z.lazy(() => MultiPartSchema).exactOptional(),
  providers: z.object({}).exactOptional(),
  parameterizedHeaders: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['empty'].includes(key) || z.array(ParameterizedHeaderSchema).safeParse(value).success,
      ),
    )
    .exactOptional(),
})

export type BodyPart = z.infer<typeof BodyPartSchema>

type MultiPartType = {
  contentDisposition?: z.infer<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: string[] }
  mediaType?: {
    type?: string
    subtype?: string
    parameters?: { [key: string]: string }
    wildcardType?: boolean
    wildcardSubtype?: boolean
  }
  messageBodyWorkers?: z.infer<typeof MessageBodyWorkersSchema>
  parent?: MultiPartType
  providers?: { [key: string]: unknown }
  bodyParts?: z.infer<typeof BodyPartSchema>[]
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: z.infer<typeof ParameterizedHeaderSchema>[]
  }
}

export const MultiPartSchema: z.ZodType<MultiPartType> = z.object({
  contentDisposition: ContentDispositionSchema.exactOptional(),
  entity: z.object({}).exactOptional(),
  headers: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) => ['empty'].includes(key) || z.array(z.string()).safeParse(value).success,
      ),
    )
    .exactOptional(),
  mediaType: z
    .object({
      type: z.string().exactOptional(),
      subtype: z.string().exactOptional(),
      parameters: z.record(z.string(), z.string()).exactOptional(),
      wildcardType: z.boolean().exactOptional(),
      wildcardSubtype: z.boolean().exactOptional(),
    })
    .exactOptional(),
  messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
  parent: z.lazy(() => MultiPartSchema).exactOptional(),
  providers: z.object({}).exactOptional(),
  bodyParts: z.array(z.lazy(() => BodyPartSchema)).exactOptional(),
  parameterizedHeaders: z
    .looseObject({ empty: z.boolean().exactOptional() })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['empty'].includes(key) || z.array(ParameterizedHeaderSchema).safeParse(value).success,
      ),
    )
    .exactOptional(),
})

export type MultiPart = z.infer<typeof MultiPartSchema>

export const FormDataContentDispositionSchema = z.object({
  type: z.string().exactOptional(),
  parameters: z.record(z.string(), z.string()).exactOptional(),
  fileName: z.string().exactOptional(),
  creationDate: z.iso.datetime({ offset: true }).exactOptional(),
  modificationDate: z.iso.datetime({ offset: true }).exactOptional(),
  readDate: z.iso.datetime({ offset: true }).exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type FormDataContentDisposition = z.infer<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = z
  .object({
    contentDisposition: ContentDispositionSchema.exactOptional(),
    entity: z.object({}).exactOptional(),
    headers: z
      .looseObject({ empty: z.boolean().exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) => ['empty'].includes(key) || z.array(z.string()).safeParse(value).success,
        ),
      )
      .exactOptional(),
    mediaType: z
      .object({
        type: z.string().exactOptional(),
        subtype: z.string().exactOptional(),
        parameters: z.record(z.string(), z.string()).exactOptional(),
        wildcardType: z.boolean().exactOptional(),
        wildcardSubtype: z.boolean().exactOptional(),
      })
      .exactOptional(),
    messageBodyWorkers: MessageBodyWorkersSchema.exactOptional(),
    parent: MultiPartSchema.exactOptional(),
    providers: z.object({}).exactOptional(),
    name: z.string().exactOptional(),
    value: z.string().exactOptional(),
    formDataContentDisposition: FormDataContentDispositionSchema.exactOptional(),
    simple: z.boolean().exactOptional(),
    parameterizedHeaders: z
      .looseObject({ empty: z.boolean().exactOptional() })
      .refine((val) =>
        Object.entries(val).every(
          ([key, value]) =>
            ['empty'].includes(key) || z.array(ParameterizedHeaderSchema).safeParse(value).success,
        ),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
    examples: ['file=@2018-report.pdf'],
  })

export type FormDataBodyPart = z.infer<typeof FormDataBodyPartSchema>

type ZoneRulesType = { transitions?: z.infer<typeof ZoneOffsetTransitionSchema>[] }

export const ZoneRulesSchema: z.ZodType<ZoneRulesType> = z.object({
  transitions: z.array(z.lazy(() => ZoneOffsetTransitionSchema)).exactOptional(),
})

export type ZoneRules = z.infer<typeof ZoneRulesSchema>

type ZoneOffsetTransitionType = {
  offsetBefore?: z.infer<typeof ZoneOffsetSchema>
  offsetAfter?: z.infer<typeof ZoneOffsetSchema>
  dateTimeAfter?: string
  dateTimeBefore?: string
}

export const ZoneOffsetTransitionSchema: z.ZodType<ZoneOffsetTransitionType> = z.object({
  offsetBefore: z.lazy(() => ZoneOffsetSchema).exactOptional(),
  offsetAfter: z.lazy(() => ZoneOffsetSchema).exactOptional(),
  dateTimeAfter: z.iso.datetime({ offset: true }).exactOptional(),
  dateTimeBefore: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ZoneOffsetTransition = z.infer<typeof ZoneOffsetTransitionSchema>

type ZoneOffsetType = { id?: string; rules?: z.infer<typeof ZoneRulesSchema> }

export const ZoneOffsetSchema: z.ZodType<ZoneOffsetType> = z.object({
  id: z.string().exactOptional(),
  rules: z.lazy(() => ZoneRulesSchema).exactOptional(),
})

export type ZoneOffset = z.infer<typeof ZoneOffsetSchema>

export const ZoneIdSchema = z.object({ rules: ZoneRulesSchema.exactOptional() })

export type ZoneId = z.infer<typeof ZoneIdSchema>

export const putNestedTestHandler = defineHandler({
  json: z.object({
    foo: z.string().exactOptional(),
    arr: z
      .array(z.array(z.array(z.array(z.array(z.array(z.array(z.array(z.array(z.string())))))))))
      .exactOptional(),
    obj: z
      .object({
        ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
          z
            .object({
              fooa: z
                .object({ 'foob:': z.object({ fooc: z.string().exactOptional() }).exactOptional() })
                .exactOptional(),
            })
            .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putCircularHandler = defineHandler({
  header: z.object({ authorization: z.string() }),
  form: z.object({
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
})

export const postNotQuiteCircularHandler = defineHandler({
  json: z.object({ rules: ZoneRulesSchema.exactOptional() }),
})
