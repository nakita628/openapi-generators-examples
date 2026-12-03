import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ConnectionArnSchema = Schema.String.check(
  Schema.isPattern(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type ConnectionArn = Schema.Schema.Type<typeof ConnectionArnSchema>

export const TagKeySchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type TagKey = Schema.Schema.Type<typeof TagKeySchema>

export const TagValueSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type TagValue = Schema.Schema.Type<typeof TagValueSchema>

export const TagSchema = Schema.Struct({
  Key: (() => {
    const M0 = TagKeySchema
    const M1 = Schema.Unknown.annotate({ description: "The tag's key." })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Value: (() => {
    const M0 = TagValueSchema
    const M1 = Schema.Unknown.annotate({ description: "The tag's value." })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({
  description:
    '<p>A tag is a key-value pair that is used to manage the resource.</p> <p>This tag is available for use by AWS services that support tags.</p>',
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagListSchema = Schema.Array(TagSchema).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
)

export type TagList = Schema.Schema.Type<typeof TagListSchema>

export const CreateConnectionOutputSchema = Schema.Struct({
  ConnectionArn: (() => {
    const M0 = ConnectionArnSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The Amazon Resource Name (ARN) of the connection to be created. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Specifies the tags applied to the resource.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type CreateConnectionOutput = Schema.Schema.Type<typeof CreateConnectionOutputSchema>

export const ProviderTypeSchema = Schema.Literals(['Bitbucket', 'GitHub', 'GitHubEnterpriseServer'])

export type ProviderType = Schema.Schema.Type<typeof ProviderTypeSchema>

export const ConnectionNameSchema = Schema.String.check(
  Schema.isPattern(/[\s\S]*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
)

export type ConnectionName = Schema.Schema.Type<typeof ConnectionNameSchema>

export const HostArnSchema = Schema.String.check(
  Schema.isPattern(/arn:aws(-[\w]+)*:codestar-connections:.+:[0-9]{12}:host\/.+/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type HostArn = Schema.Schema.Type<typeof HostArnSchema>

export const CreateConnectionInputSchema = Schema.Struct({
  ProviderType: Schema.optionalKey(
    (() => {
      const M0 = ProviderTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the external provider where your third-party code repository is configured.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ConnectionName: (() => {
    const M0 = ConnectionNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The name of the connection to be created. The name must be unique in the calling AWS account.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The key-value pair to use when tagging the resource.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  HostArn: Schema.optionalKey(
    (() => {
      const M0 = HostArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Amazon Resource Name (ARN) of the host associated with the connection to be created.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type CreateConnectionInput = Schema.Schema.Type<typeof CreateConnectionInputSchema>

export const LimitExceededExceptionSchema = Schema.Unknown

export type LimitExceededException = Schema.Schema.Type<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = Schema.Unknown

export type ResourceNotFoundException = Schema.Schema.Type<typeof ResourceNotFoundExceptionSchema>

export const ResourceUnavailableExceptionSchema = Schema.Unknown

export type ResourceUnavailableException = Schema.Schema.Type<
  typeof ResourceUnavailableExceptionSchema
>

export const CreateHostOutputSchema = Schema.Struct({
  HostArn: Schema.optionalKey(
    (() => {
      const M0 = HostArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the host to be created.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Tags: Schema.optionalKey(TagListSchema),
})

export type CreateHostOutput = Schema.Schema.Type<typeof CreateHostOutputSchema>

export const HostNameSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type HostName = Schema.Schema.Type<typeof HostNameSchema>

export const UrlSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
)

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const VpcIdSchema = Schema.String.check(
  Schema.isPattern(/vpc-\w{8}(\w{9})?/),
  Schema.makeFilter((input) => [...input].length >= 12, {
    expected: 'a string of at least 12 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 21, {
    expected: 'a string of at most 21 characters',
  }),
)

export type VpcId = Schema.Schema.Type<typeof VpcIdSchema>

export const SubnetIdSchema = Schema.String.check(
  Schema.isPattern(/subnet-\w{8}(\w{9})?/),
  Schema.makeFilter((input) => [...input].length >= 15, {
    expected: 'a string of at least 15 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 24, {
    expected: 'a string of at most 24 characters',
  }),
)

export type SubnetId = Schema.Schema.Type<typeof SubnetIdSchema>

export const SubnetIdsSchema = Schema.Array(SubnetIdSchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10),
)

export type SubnetIds = Schema.Schema.Type<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = Schema.String.check(
  Schema.isPattern(/sg-\w{8}(\w{9})?/),
  Schema.makeFilter((input) => [...input].length >= 11, {
    expected: 'a string of at least 11 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 20, {
    expected: 'a string of at most 20 characters',
  }),
)

export type SecurityGroupId = Schema.Schema.Type<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Schema.Array(SecurityGroupIdSchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(10),
)

export type SecurityGroupIds = Schema.Schema.Type<typeof SecurityGroupIdsSchema>

export const TlsCertificateSchema = Schema.String.check(
  Schema.isPattern(/[\s\S]*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16384, {
    expected: 'a string of at most 16384 characters',
  }),
)

export type TlsCertificate = Schema.Schema.Type<typeof TlsCertificateSchema>

export const VpcConfigurationSchema = Schema.Struct({
  VpcId: (() => {
    const M0 = VpcIdSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The ID of the Amazon VPC connected to the infrastructure where your provider type is installed.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  SubnetIds: (() => {
    const M0 = SubnetIdsSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The ID of the subnet or subnets associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  SecurityGroupIds: (() => {
    const M0 = SecurityGroupIdsSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The ID of the security group or security groups associated with the Amazon VPC connected to the infrastructure where your provider type is installed.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  TlsCertificate: Schema.optionalKey(
    (() => {
      const M0 = TlsCertificateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The value of the Transport Layer Security (TLS) certificate associated with the infrastructure where your provider type is installed.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ description: 'The VPC configuration provisioned for the host.' })

export type VpcConfiguration = Schema.Schema.Type<typeof VpcConfigurationSchema>

export const CreateHostInputSchema = Schema.Struct({
  Name: (() => {
    const M0 = HostNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The name of the host to be created. The name must be unique in the calling AWS account.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ProviderType: (() => {
    const M0 = ProviderTypeSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ProviderEndpoint: (() => {
    const M0 = UrlSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The endpoint of the infrastructure to be represented by the host after it is created.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  VpcConfiguration: Schema.optionalKey(
    (() => {
      const M0 = VpcConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The VPC configuration to be provisioned for the host. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Tags: Schema.optionalKey(TagListSchema),
})

export type CreateHostInput = Schema.Schema.Type<typeof CreateHostInputSchema>

export const DeleteConnectionOutputSchema = Schema.Struct({})

export type DeleteConnectionOutput = Schema.Schema.Type<typeof DeleteConnectionOutputSchema>

export const DeleteConnectionInputSchema = Schema.Struct({
  ConnectionArn: (() => {
    const M0 = ConnectionArnSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The Amazon Resource Name (ARN) of the connection to be deleted.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type DeleteConnectionInput = Schema.Schema.Type<typeof DeleteConnectionInputSchema>

export const DeleteHostOutputSchema = Schema.Struct({})

export type DeleteHostOutput = Schema.Schema.Type<typeof DeleteHostOutputSchema>

export const DeleteHostInputSchema = Schema.Struct({
  HostArn: (() => {
    const M0 = HostArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the host to be deleted.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type DeleteHostInput = Schema.Schema.Type<typeof DeleteHostInputSchema>

export const AccountIdSchema = Schema.String.check(
  Schema.isPattern(/[0-9]{12}/),
  Schema.makeFilter((input) => [...input].length === 12, { expected: 'a string of 12 characters' }),
)

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const ConnectionStatusSchema = Schema.Literals(['PENDING', 'AVAILABLE', 'ERROR'])

export type ConnectionStatus = Schema.Schema.Type<typeof ConnectionStatusSchema>

export const ConnectionSchema = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    (() => {
      const M0 = ConnectionNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the connection. Connection names must be unique in an AWS user account.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ConnectionArn: Schema.optionalKey(
    (() => {
      const M0 = ConnectionArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The Amazon Resource Name (ARN) of the connection. The ARN is used as the connection reference when the connection is shared between AWS services.</p> <note> <p>The ARN is never reused if the connection is deleted.</p> </note>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ProviderType: Schema.optionalKey(
    (() => {
      const M0 = ProviderTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the external provider where your third-party code repository is configured.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  OwnerAccountId: Schema.optionalKey(
    (() => {
      const M0 = AccountIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The identifier of the external provider where your third-party code repository is configured. For Bitbucket, this is the account ID of the owner of the Bitbucket repository.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ConnectionStatus: Schema.optionalKey(
    (() => {
      const M0 = ConnectionStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The current status of the connection. ' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  HostArn: Schema.optionalKey(
    (() => {
      const M0 = HostArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the host associated with the connection.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    '<p>A resource that is used to connect third-party source providers with services like AWS CodePipeline.</p> <p>Note: A connection created through CloudFormation, the CLI, or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by updating the connection in the console.</p>',
})

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const GetConnectionOutputSchema = Schema.Struct({
  Connection: Schema.optionalKey(
    (() => {
      const M0 = ConnectionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The connection details, such as status, owner, and provider type.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type GetConnectionOutput = Schema.Schema.Type<typeof GetConnectionOutputSchema>

export const GetConnectionInputSchema = Schema.Struct({
  ConnectionArn: (() => {
    const M0 = ConnectionArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of a connection.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type GetConnectionInput = Schema.Schema.Type<typeof GetConnectionInputSchema>

export const HostStatusSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type HostStatus = Schema.Schema.Type<typeof HostStatusSchema>

export const GetHostOutputSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = HostNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the requested host.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Status: Schema.optionalKey(
    (() => {
      const M0 = HostStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the requested host.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ProviderType: Schema.optionalKey(
    (() => {
      const M0 = ProviderTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The provider type of the requested host, such as GitHub Enterprise Server.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ProviderEndpoint: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The endpoint of the infrastructure represented by the requested host.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  VpcConfiguration: Schema.optionalKey(
    (() => {
      const M0 = VpcConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The VPC configuration of the requested host.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type GetHostOutput = Schema.Schema.Type<typeof GetHostOutputSchema>

export const GetHostInputSchema = Schema.Struct({
  HostArn: (() => {
    const M0 = HostArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the requested host.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type GetHostInput = Schema.Schema.Type<typeof GetHostInputSchema>

export const ConnectionListSchema = Schema.Array(ConnectionSchema)

export type ConnectionList = Schema.Schema.Type<typeof ConnectionListSchema>

export const NextTokenSchema = Schema.String.check(
  Schema.isPattern(/.*/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const ListConnectionsOutputSchema = Schema.Struct({
  Connections: Schema.optionalKey(
    (() => {
      const M0 = ConnectionListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A list of connections and the details for each connection, such as status, owner, and provider type.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A token that can be used in the next <code>ListConnections</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListConnectionsOutput = Schema.Schema.Type<typeof ListConnectionsOutputSchema>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
)

export type MaxResults = Schema.Schema.Type<typeof MaxResultsSchema>

export const ListConnectionsInputSchema = Schema.Struct({
  ProviderTypeFilter: Schema.optionalKey(
    (() => {
      const M0 = ProviderTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  HostArnFilter: Schema.optionalKey(
    (() => {
      const M0 = HostArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Filters the list of connections to those associated with a specified host.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  MaxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxResultsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token that was returned from the previous <code>ListConnections</code> call, which can be used to return the next set of connections in the list.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListConnectionsInput = Schema.Schema.Type<typeof ListConnectionsInputSchema>

export const HostStatusMessageSchema = Schema.String

export type HostStatusMessage = Schema.Schema.Type<typeof HostStatusMessageSchema>

export const HostSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = HostNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the host.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  HostArn: Schema.optionalKey(
    (() => {
      const M0 = HostArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the host.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ProviderType: Schema.optionalKey(
    (() => {
      const M0 = ProviderTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the installed provider to be associated with your connection. The host resource represents the infrastructure where your provider type is installed. The valid provider type is GitHub Enterprise Server.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ProviderEndpoint: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The endpoint of the infrastructure where your provider type is installed.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  VpcConfiguration: Schema.optionalKey(
    (() => {
      const M0 = VpcConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The VPC configuration provisioned for the host.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Status: Schema.optionalKey(
    (() => {
      const M0 = HostStatusSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The status of the host, such as PENDING, AVAILABLE, VPC_CONFIG_DELETING, VPC_CONFIG_INITIALIZING, and VPC_CONFIG_FAILED_INITIALIZATION.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  StatusMessage: Schema.optionalKey(
    (() => {
      const M0 = HostStatusMessageSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status description for the host.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({
  description:
    '<p>A resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
})

export type Host = Schema.Schema.Type<typeof HostSchema>

export const HostListSchema = Schema.Array(HostSchema)

export type HostList = Schema.Schema.Type<typeof HostListSchema>

export const ListHostsOutputSchema = Schema.Struct({
  Hosts: Schema.optionalKey(
    (() => {
      const M0 = HostListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A list of hosts and the details for each host, such as status, endpoint, and provider type.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A token that can be used in the next <code>ListHosts</code> call. To view all items in the list, continue to call this operation with each subsequent token until no more <code>nextToken</code> values are returned.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListHostsOutput = Schema.Schema.Type<typeof ListHostsOutputSchema>

export const ListHostsInputSchema = Schema.Struct({
  MaxResults: Schema.optionalKey(
    (() => {
      const M0 = MaxResultsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token that was returned from the previous <code>ListHosts</code> call, which can be used to return the next set of hosts in the list.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListHostsInput = Schema.Schema.Type<typeof ListHostsInputSchema>

export const ListTagsForResourceOutputSchema = Schema.Struct({
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A list of tag key and value pairs associated with the specified resource.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type ListTagsForResourceOutput = Schema.Schema.Type<typeof ListTagsForResourceOutputSchema>

export const AmazonResourceNameSchema = Schema.String.check(
  Schema.isPattern(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1011, {
    expected: 'a string of at most 1011 characters',
  }),
)

export type AmazonResourceName = Schema.Schema.Type<typeof AmazonResourceNameSchema>

export const ListTagsForResourceInputSchema = Schema.Struct({
  ResourceArn: (() => {
    const M0 = AmazonResourceNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The Amazon Resource Name (ARN) of the resource for which you want to get information about tags, if any.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type ListTagsForResourceInput = Schema.Schema.Type<typeof ListTagsForResourceInputSchema>

export const TagResourceOutputSchema = Schema.Struct({})

export type TagResourceOutput = Schema.Schema.Type<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = Schema.Struct({
  ResourceArn: (() => {
    const M0 = AmazonResourceNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The Amazon Resource Name (ARN) of the resource to which you want to add or update tags.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Tags: (() => {
    const M0 = TagListSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The tags you want to modify or add to the resource.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type TagResourceInput = Schema.Schema.Type<typeof TagResourceInputSchema>

export const UntagResourceOutputSchema = Schema.Struct({})

export type UntagResourceOutput = Schema.Schema.Type<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = Schema.Array(TagKeySchema).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
)

export type TagKeyList = Schema.Schema.Type<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Schema.Struct({
  ResourceArn: (() => {
    const M0 = AmazonResourceNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the resource to remove tags from.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  TagKeys: (() => {
    const M0 = TagKeyListSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The list of keys for the tags to be removed from the resource.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
})

export type UntagResourceInput = Schema.Schema.Type<typeof UntagResourceInputSchema>

export const UpdateHostOutputSchema = Schema.Struct({})

export type UpdateHostOutput = Schema.Schema.Type<typeof UpdateHostOutputSchema>

export const UpdateHostInputSchema = Schema.Struct({
  HostArn: (() => {
    const M0 = HostArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the host to be updated.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ProviderEndpoint: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The URL or endpoint of the host to be updated.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  VpcConfiguration: Schema.optionalKey(
    (() => {
      const M0 = VpcConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The VPC configuration of the host to be updated. A VPC must be configured and the infrastructure to be represented by the host must already be connected to the VPC.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type UpdateHostInput = Schema.Schema.Type<typeof UpdateHostInputSchema>

export const ConflictExceptionSchema = Schema.Unknown

export type ConflictException = Schema.Schema.Type<typeof ConflictExceptionSchema>

export const UnsupportedOperationExceptionSchema = Schema.Unknown

export type UnsupportedOperationException = Schema.Schema.Type<
  typeof UnsupportedOperationExceptionSchema
>

export const XAmzContentSha256ParamsSchema = Schema.String
export const XAmzDateParamsSchema = Schema.String
export const XAmzAlgorithmParamsSchema = Schema.String
export const XAmzCredentialParamsSchema = Schema.String
export const XAmzSecurityTokenParamsSchema = Schema.String
export const XAmzSignatureParamsSchema = Schema.String
export const XAmzSignedHeadersParamsSchema = Schema.String

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CreateConnectionInputSchema),
    response: Schema.toStandardSchemaV1(CreateConnectionOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CreateHostInputSchema),
    response: Schema.toStandardSchemaV1(CreateHostOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnectionHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(DeleteConnectionInputSchema),
    response: Schema.toStandardSchemaV1(DeleteConnectionOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(DeleteHostInputSchema),
    response: Schema.toStandardSchemaV1(DeleteHostOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(GetConnectionInputSchema),
    response: Schema.toStandardSchemaV1(GetConnectionOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHostHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(GetHostInputSchema),
    response: Schema.toStandardSchemaV1(GetHostOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(ListConnectionsInputSchema),
    response: Schema.toStandardSchemaV1(ListConnectionsOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(ListHostsInputSchema),
    response: Schema.toStandardSchemaV1(ListHostsOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(ListTagsForResourceInputSchema),
    response: Schema.toStandardSchemaV1(ListTagsForResourceOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(TagResourceInputSchema),
    response: Schema.toStandardSchemaV1(TagResourceOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResourceHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(UntagResourceInputSchema),
    response: Schema.toStandardSchemaV1(UntagResourceOutputSchema),
  })

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHostHandler =
  defineHandler({
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateHostInputSchema),
    response: Schema.toStandardSchemaV1(UpdateHostOutputSchema),
  })
