import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  StringSchema,
  TagSchema,
  CreateVpnConnectionResultSchema,
  TunnelInsideIpVersionSchema,
  TransitGatewayAttachmentIdSchema,
  CloudWatchLogGroupArnSchema,
  IKEVersionsRequestListValueSchema,
  ResourceTypeSchema,
  Phase1EncryptionAlgorithmsRequestListValueSchema,
  Phase1IntegrityAlgorithmsRequestListValueSchema,
  Phase2EncryptionAlgorithmsRequestListValueSchema,
  Phase2IntegrityAlgorithmsRequestListValueSchema,
} from '../components'

export const actionCreateVpnConnectionHandler = new Hono()
  .get(
    '/#Action=CreateVpnConnection',
    describeRoute({
      operationId: 'GET_CreateVpnConnection',
      description:
        '<p>Creates a VPN connection between an existing virtual private gateway or transit gateway and a customer gateway. The supported connection type is <code>ipsec.1</code>.</p> <p>The response includes information that you need to give to your network administrator to configure your customer gateway.</p> <important> <p>We strongly recommend that you use HTTPS when calling this operation because the response contains sensitive cryptographic information for configuring your customer gateway device.</p> </important> <p>If you decide to shut down your VPN connection for any reason and later create a new VPN connection, you must reconfigure your customer gateway with the new information returned from this call.</p> <p>This is an idempotent operation. If you perform the operation more than once, Amazon EC2 doesn\'t return an error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateVpnConnectionResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CustomerGatewayId: Schema.String,
          Type: Schema.String,
          VpnGatewayId: Schema.optionalKey(Schema.String),
          TransitGatewayId: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          Options: Schema.optionalKey(
            Schema.Struct({
              EnableAcceleration: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '<p>Indicate whether to enable acceleration for the VPN connection.</p> <p>Default: <code>false</code> </p>',
                        }),
                      )(input),
                    ),
                  ),
              ),
              StaticRoutesOnly: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '<p>Indicate whether the VPN connection uses static routes only. If you are creating a VPN connection for a device that does not support BGP, you must specify <code>true</code>. Use <a>CreateVpnConnectionRoute</a> to create a static route.</p> <p>Default: <code>false</code> </p>',
                        }),
                      )(input),
                    ),
                  ),
              ),
              TunnelInsideIpVersion: Schema.optionalKey(
                (() => {
                  const M0 = TunnelInsideIpVersionSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.</p> <p>Default: <code>ipv4</code> </p>',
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
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              TunnelOptions: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        TunnelInsideCidr: Schema.optionalKey(
                          (() => {
                            const M0 = StringSchema
                            const M1 = Schema.Unknown.annotate({
                              description:
                                '<p>The range of inside IPv4 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same virtual private gateway. </p> <p>Constraints: A size /30 CIDR block from the <code>169.254.0.0/16</code> range. The following CIDR blocks are reserved and cannot be used:</p> <ul> <li> <p> <code>169.254.0.0/30</code> </p> </li> <li> <p> <code>169.254.1.0/30</code> </p> </li> <li> <p> <code>169.254.2.0/30</code> </p> </li> <li> <p> <code>169.254.3.0/30</code> </p> </li> <li> <p> <code>169.254.4.0/30</code> </p> </li> <li> <p> <code>169.254.5.0/30</code> </p> </li> <li> <p> <code>169.254.169.252/30</code> </p> </li> </ul>',
                            })
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                        (value) =>
                                          typeof value === 'object' &&
                                          value !== null &&
                                          !Array.isArray(value),
                                      )
                                        ? Object.assign({}, ...values)
                                        : values[0]
                                      return isAll(merged)
                                        ? Effect.succeed(merged)
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
                                    }),
                                  ),
                                ),
                                encode: SchemaGetter.passthrough({ strict: false }),
                              }),
                            )
                          })(),
                        ),
                        TunnelInsideIpv6Cidr: Schema.optionalKey(
                          (() => {
                            const M0 = StringSchema
                            const M1 = Schema.Unknown.annotate({
                              description:
                                '<p>The range of inside IPv6 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same transit gateway.</p> <p>Constraints: A size /126 CIDR block from the local <code>fd00::/8</code> range.</p>',
                            })
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                        (value) =>
                                          typeof value === 'object' &&
                                          value !== null &&
                                          !Array.isArray(value),
                                      )
                                        ? Object.assign({}, ...values)
                                        : values[0]
                                      return isAll(merged)
                                        ? Effect.succeed(merged)
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
                                    }),
                                  ),
                                ),
                                encode: SchemaGetter.passthrough({ strict: false }),
                              }),
                            )
                          })(),
                        ),
                        PreSharedKey: Schema.optionalKey(
                          (() => {
                            const M0 = StringSchema
                            const M1 = Schema.Unknown.annotate({
                              description:
                                '<p>The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and customer gateway.</p> <p>Constraints: Allowed characters are alphanumeric characters, periods (.), and underscores (_). Must be between 8 and 64 characters in length and cannot start with zero (0).</p>',
                            })
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                        (value) =>
                                          typeof value === 'object' &&
                                          value !== null &&
                                          !Array.isArray(value),
                                      )
                                        ? Object.assign({}, ...values)
                                        : values[0]
                                      return isAll(merged)
                                        ? Effect.succeed(merged)
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
                                    }),
                                  ),
                                ),
                                encode: SchemaGetter.passthrough({ strict: false }),
                              }),
                            )
                          })(),
                        ),
                        Phase1LifetimeSeconds: Schema.optionalKey(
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
                            .check(Schema.isInt())
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      '<p>The lifetime for phase 1 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 28,800.</p> <p>Default: <code>28800</code> </p>',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        Phase2LifetimeSeconds: Schema.optionalKey(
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
                            .check(Schema.isInt())
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      '<p>The lifetime for phase 2 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 3,600. The value must be less than the value for <code>Phase1LifetimeSeconds</code>.</p> <p>Default: <code>3600</code> </p>',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        RekeyMarginTimeSeconds: Schema.optionalKey(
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
                            .check(Schema.isInt())
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      '<p>The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web Services side of the VPN connection performs an IKE rekey. The exact time of the rekey is randomly selected based on the value for <code>RekeyFuzzPercentage</code>.</p> <p>Constraints: A value between 60 and half of <code>Phase2LifetimeSeconds</code>.</p> <p>Default: <code>540</code> </p>',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        RekeyFuzzPercentage: Schema.optionalKey(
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
                            .check(Schema.isInt())
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      '<p>The percentage of the rekey window (determined by <code>RekeyMarginTimeSeconds</code>) during which the rekey time is randomly selected.</p> <p>Constraints: A value between 0 and 100.</p> <p>Default: <code>100</code> </p>',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        ReplayWindowSize: Schema.optionalKey(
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
                            .check(Schema.isInt())
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      '<p>The number of packets in an IKE replay window.</p> <p>Constraints: A value between 64 and 2048.</p> <p>Default: <code>1024</code> </p>',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        DPDTimeoutSeconds: Schema.optionalKey(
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
                            .check(Schema.isInt())
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      '<p>The number of seconds after which a DPD timeout occurs.</p> <p>Constraints: A value greater than or equal to 30.</p> <p>Default: <code>30</code> </p>',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        DPDTimeoutAction: Schema.optionalKey(
                          (() => {
                            const M0 = StringSchema
                            const M1 = Schema.Unknown.annotate({
                              description:
                                '<p>The action to take after DPD timeout occurs. Specify <code>restart</code> to restart the IKE initiation. Specify <code>clear</code> to end the IKE session.</p> <p>Valid Values: <code>clear</code> | <code>none</code> | <code>restart</code> </p> <p>Default: <code>clear</code> </p>',
                            })
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                        (value) =>
                                          typeof value === 'object' &&
                                          value !== null &&
                                          !Array.isArray(value),
                                      )
                                        ? Object.assign({}, ...values)
                                        : values[0]
                                      return isAll(merged)
                                        ? Effect.succeed(merged)
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
                                    }),
                                  ),
                                ),
                                encode: SchemaGetter.passthrough({ strict: false }),
                              }),
                            )
                          })(),
                        ),
                        Phase1EncryptionAlgorithms: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                (() => {
                                  const M0 = Phase1EncryptionAlgorithmsRequestListValueSchema
                                  const M1 = Schema.Unknown
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type =>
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
                                              (value) =>
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
                                }),
                              )(input),
                            ),
                          ),
                        ),
                        Phase2EncryptionAlgorithms: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                (() => {
                                  const M0 = Phase2EncryptionAlgorithmsRequestListValueSchema
                                  const M1 = Schema.Unknown
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type =>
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
                                              (value) =>
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
                                }),
                              )(input),
                            ),
                          ),
                        ),
                        Phase1IntegrityAlgorithms: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                (() => {
                                  const M0 = Phase1IntegrityAlgorithmsRequestListValueSchema
                                  const M1 = Schema.Unknown
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type =>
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
                                              (value) =>
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
                                }),
                              )(input),
                            ),
                          ),
                        ),
                        Phase2IntegrityAlgorithms: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                (() => {
                                  const M0 = Phase2IntegrityAlgorithmsRequestListValueSchema
                                  const M1 = Schema.Unknown
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type =>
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
                                              (value) =>
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
                                }),
                              )(input),
                            ),
                          ),
                        ),
                        Phase1DHGroupNumbers: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Struct({
                                  Value: Schema.optionalKey(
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
                                      .check(Schema.isInt())
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description: 'The Diffie-Hellmann group number.',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                })
                                  .annotate({
                                    description:
                                      'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 1 IKE negotiations.',
                                  })
                                  .check(
                                    Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
                                  ),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
                                }),
                              )(input),
                            ),
                          ),
                        ),
                        Phase2DHGroupNumbers: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Struct({
                                  Value: Schema.optionalKey(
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
                                      .check(Schema.isInt())
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description: 'The Diffie-Hellmann group number.',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                })
                                  .annotate({
                                    description:
                                      'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 2 IKE negotiations.',
                                  })
                                  .check(
                                    Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input)),
                                  ),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>5</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
                                }),
                              )(input),
                            ),
                          ),
                        ),
                        IKEVersions: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                (() => {
                                  const M0 = IKEVersionsRequestListValueSchema
                                  const M1 = Schema.Unknown
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type =>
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
                                              (value) =>
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                              ),
                            ),
                          ).check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    '<p>The IKE versions that are permitted for the VPN tunnel.</p> <p>Valid values: <code>ikev1</code> | <code>ikev2</code> </p>',
                                }),
                              )(input),
                            ),
                          ),
                        ),
                        StartupAction: Schema.optionalKey(
                          (() => {
                            const M0 = StringSchema
                            const M1 = Schema.Unknown.annotate({
                              description:
                                '<p>The action to take when the establishing the tunnel for the VPN connection. By default, your customer gateway device must initiate the IKE negotiation and bring up the tunnel. Specify <code>start</code> for Amazon Web Services to initiate the IKE negotiation.</p> <p>Valid Values: <code>add</code> | <code>start</code> </p> <p>Default: <code>add</code> </p>',
                            })
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type & typeof M1.Type =>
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
                                        (value) =>
                                          typeof value === 'object' &&
                                          value !== null &&
                                          !Array.isArray(value),
                                      )
                                        ? Object.assign({}, ...values)
                                        : values[0]
                                      return isAll(merged)
                                        ? Effect.succeed(merged)
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
                                    }),
                                  ),
                                ),
                                encode: SchemaGetter.passthrough({ strict: false }),
                              }),
                            )
                          })(),
                        ),
                        LogOptions: Schema.optionalKey(
                          Schema.Struct({
                            CloudWatchLogOptions: Schema.optionalKey(
                              Schema.Struct({
                                LogEnabled: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  )
                                    .pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    )
                                    .check(
                                      Schema.makeFilter((input) =>
                                        Schema.is(
                                          Schema.Unknown.annotate({
                                            description:
                                              '<p>Enable or disable VPN tunnel logging feature. Default value is <code>False</code>.</p> <p>Valid values: <code>True</code> | <code>False</code> </p>',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                ),
                                LogGroupArn: Schema.optionalKey(
                                  (() => {
                                    const M0 = CloudWatchLogGroupArnSchema
                                    const M1 = Schema.Unknown.annotate({
                                      description:
                                        'The Amazon Resource Name (ARN) of the CloudWatch log group to send logs to.',
                                    })
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                (value) =>
                                                  typeof value === 'object' &&
                                                  value !== null &&
                                                  !Array.isArray(value),
                                              )
                                                ? Object.assign({}, ...values)
                                                : values[0]
                                              return isAll(merged)
                                                ? Effect.succeed(merged)
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
                                            }),
                                          ),
                                        ),
                                        encode: SchemaGetter.passthrough({ strict: false }),
                                      }),
                                    )
                                  })(),
                                ),
                                LogOutputFormat: Schema.optionalKey(
                                  (() => {
                                    const M0 = StringSchema
                                    const M1 = Schema.Unknown.annotate({
                                      description:
                                        '<p>Set log format. Default format is <code>json</code>.</p> <p>Valid values: <code>json</code> | <code>text</code> </p>',
                                    })
                                    const isAll = (
                                      input: unknown,
                                    ): input is typeof M0.Type & typeof M1.Type =>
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
                                                (value) =>
                                                  typeof value === 'object' &&
                                                  value !== null &&
                                                  !Array.isArray(value),
                                              )
                                                ? Object.assign({}, ...values)
                                                : values[0]
                                              return isAll(merged)
                                                ? Effect.succeed(merged)
                                                : Effect.fail(
                                                    new SchemaIssue.InvalidValue(undefined, merged),
                                                  )
                                            }),
                                          ),
                                        ),
                                        encode: SchemaGetter.passthrough({ strict: false }),
                                      }),
                                    )
                                  })(),
                                ),
                              })
                                .annotate({
                                  description: 'Options for sending VPN tunnel logs to CloudWatch.',
                                })
                                .check(
                                  Schema.makeFilter((input) =>
                                    Schema.is(
                                      Schema.Unknown.annotate({
                                        description:
                                          'Options for sending VPN tunnel logs to CloudWatch.',
                                      }),
                                    )(input),
                                  ),
                                ),
                            ),
                          })
                            .annotate({ description: 'Options for logging VPN tunnel activity.' })
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description: 'Options for logging VPN tunnel activity.',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        EnableTunnelLifecycleControl: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Boolean,
                                SchemaTransformation.transform({
                                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  encode: (output) => (output ? 'true' : 'false'),
                                }),
                              ),
                            )
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      'Turn on or off tunnel endpoint lifecycle control feature.',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                      }).annotate({ description: 'The tunnel options for a single VPN tunnel.' }),
                    ),
                  ),
                ).check(
                  Schema.makeFilter((input) =>
                    Schema.is(
                      Schema.Unknown.annotate({
                        description: 'The tunnel options for the VPN connection.',
                      }),
                    )(input),
                  ),
                ),
              ),
              LocalIpv4NetworkCidr: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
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
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              RemoteIpv4NetworkCidr: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The IPv4 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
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
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              LocalIpv6NetworkCidr: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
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
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              RemoteIpv6NetworkCidr: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The IPv6 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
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
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              OutsideIpAddressType: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The type of IPv4 address assigned to the outside interface of the customer gateway device.</p> <p>Valid values: <code>PrivateIpv4</code> | <code>PublicIpv4</code> </p> <p>Default: <code>PublicIpv4</code> </p>',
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
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              TransportTransitGatewayAttachmentId: Schema.optionalKey(
                (() => {
                  const M0 = TransitGatewayAttachmentIdSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The transit gateway attachment ID to use for the VPN tunnel.</p> <p>Required if <code>OutsideIpAddressType</code> is set to <code>PrivateIpv4</code>.</p>',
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
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            }).annotate({ description: 'Describes VPN connection options.' }),
          ),
          TagSpecification: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    ResourceType: Schema.optionalKey(
                      (() => {
                        const M0 = ResourceTypeSchema
                        const M1 = Schema.Unknown.annotate({
                          description: 'The type of resource to tag on creation.',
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
                                    (value) =>
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    Tags: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            (() => {
                              const M0 = TagSchema
                              const M1 = Schema.Unknown
                              const isAll = (
                                input: unknown,
                              ): input is typeof M0.Type & typeof M1.Type =>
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
                                          (value) =>
                                            typeof value === 'object' &&
                                            value !== null &&
                                            !Array.isArray(value),
                                        )
                                          ? Object.assign({}, ...values)
                                          : values[0]
                                        return isAll(merged)
                                          ? Effect.succeed(merged)
                                          : Effect.fail(
                                              new SchemaIssue.InvalidValue(undefined, merged),
                                            )
                                      }),
                                    ),
                                  ),
                                  encode: SchemaGetter.passthrough({ strict: false }),
                                }),
                              )
                            })(),
                          ),
                        ),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description: 'The tags to apply to the resource.',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({
                      description:
                        "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                    })
                    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
                ),
              ),
            ),
          ),
          Action: Schema.Literal('CreateVpnConnection'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateVpnConnection',
    describeRoute({
      operationId: 'POST_CreateVpnConnection',
      description:
        '<p>Creates a VPN connection between an existing virtual private gateway or transit gateway and a customer gateway. The supported connection type is <code>ipsec.1</code>.</p> <p>The response includes information that you need to give to your network administrator to configure your customer gateway.</p> <important> <p>We strongly recommend that you use HTTPS when calling this operation because the response contains sensitive cryptographic information for configuring your customer gateway device.</p> </important> <p>If you decide to shut down your VPN connection for any reason and later create a new VPN connection, you must reconfigure your customer gateway with the new information returned from this call.</p> <p>This is an idempotent operation. If you perform the operation more than once, Amazon EC2 doesn\'t return an error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateVpnConnectionResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateVpnConnection'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
