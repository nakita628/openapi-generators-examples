import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  StringSchema,
  SubnetIdSchema,
  DefaultTargetCapacityTypeSchema,
  TargetCapacityUnitTypeSchema,
  ImageIdSchema,
  InstanceTypeSchema,
  PlacementGroupNameSchema,
  PlacementGroupIdSchema,
  BareMetalSchema,
  BurstablePerformanceSchema,
  LocalStorageSchema,
  ModifyFleetResultSchema,
  TenancySchema,
  AcceleratorManufacturerSchema,
  AcceleratorNameSchema,
  AcceleratorTypeSchema,
  AllowedInstanceTypeSchema,
  CpuManufacturerSchema,
  ExcludedInstanceTypeSchema,
  FleetLaunchTemplateSpecificationRequestSchema,
  InstanceGenerationSchema,
  LocalStorageTypeSchema,
} from '../components'

export const actionModifyFleetHandler = new Hono()
  .get(
    '/#Action=ModifyFleet',
    describeRoute({
      operationId: 'GET_ModifyFleet',
      description:
        '<p>Modifies the specified EC2 Fleet.</p> <p>You can only modify an EC2 Fleet request of type <code>maintain</code>.</p> <p>While the EC2 Fleet is being modified, it is in the <code>modifying</code> state.</p> <p>To scale up your EC2 Fleet, increase its target capacity. The EC2 Fleet launches the additional Spot Instances according to the allocation strategy for the EC2 Fleet request. If the allocation strategy is <code>lowest-price</code>, the EC2 Fleet launches instances using the Spot Instance pool with the lowest price. If the allocation strategy is <code>diversified</code>, the EC2 Fleet distributes the instances across the Spot Instance pools. If the allocation strategy is <code>capacity-optimized</code>, EC2 Fleet launches instances from Spot Instance pools with optimal capacity for the number of instances that are launching.</p> <p>To scale down your EC2 Fleet, decrease its target capacity. First, the EC2 Fleet cancels any open requests that exceed the new target capacity. You can request that the EC2 Fleet terminate Spot Instances until the size of the fleet no longer exceeds the new target capacity. If the allocation strategy is <code>lowest-price</code>, the EC2 Fleet terminates the instances with the highest price per unit. If the allocation strategy is <code>capacity-optimized</code>, the EC2 Fleet terminates the instances in the Spot Instance pools that have the least available Spot Instance capacity. If the allocation strategy is <code>diversified</code>, the EC2 Fleet terminates instances across the Spot Instance pools. Alternatively, you can request that the EC2 Fleet keep the fleet at its current size, but not replace any Spot Instances that are interrupted or that you terminate manually.</p> <p>If you are finished with your EC2 Fleet for now, but will use it again later, you can set the target capacity to 0.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ModifyFleetResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          ExcessCapacityTerminationPolicy: Schema.optionalKey(
            Schema.Literals(['no-termination', 'termination']),
          ),
          LaunchTemplateConfig: Schema.optionalKey(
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
                    LaunchTemplateSpecification: Schema.optionalKey(
                      (() => {
                        const M0 = FleetLaunchTemplateSpecificationRequestSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The launch template to use. You must specify either the launch template ID or launch template name in the request. ',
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
                    Overrides: Schema.optionalKey(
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
                              InstanceType: Schema.optionalKey(
                                (() => {
                                  const M0 = InstanceTypeSchema
                                  const M1 = Schema.Unknown.annotate({
                                    description:
                                      "<p>The instance type.</p> <p> <code>mac1.metal</code> is not supported as a launch template override.</p> <note> <p>If you specify <code>InstanceType</code>, you can't specify <code>InstanceRequirements</code>.</p> </note>",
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
                              MaxPrice: Schema.optionalKey(
                                (() => {
                                  const M0 = StringSchema
                                  const M1 = Schema.Unknown.annotate({
                                    description:
                                      '<p>The maximum price per unit hour that you are willing to pay for a Spot Instance. We do not recommend using this parameter because it can lead to increased interruptions. If you do not specify this parameter, you will pay the current Spot price. </p> <important> <p>If you specify a maximum price, your instances will be interrupted more frequently than if you do not specify this parameter.</p> </important>',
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
                              SubnetId: Schema.optionalKey(
                                (() => {
                                  const M0 = SubnetIdSchema
                                  const M1 = Schema.Unknown.annotate({
                                    description:
                                      'The IDs of the subnets in which to launch the instances. Separate multiple subnet IDs using commas (for example, <code>subnet-1234abcdeexample1, subnet-0987cdef6example2</code>). A request of type <code>instant</code> can have only one subnet ID.',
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
                              AvailabilityZone: Schema.optionalKey(
                                (() => {
                                  const M0 = StringSchema
                                  const M1 = Schema.Unknown.annotate({
                                    description:
                                      'The Availability Zone in which to launch the instances.',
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
                              WeightedCapacity: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                )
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
                                    Schema.makeFilter((input) =>
                                      Schema.is(
                                        Schema.Unknown.annotate({
                                          description:
                                            'The number of units provided by the specified instance type.',
                                        }),
                                      )(input),
                                    ),
                                  ),
                              ),
                              Priority: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                )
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
                                    Schema.makeFilter((input) =>
                                      Schema.is(
                                        Schema.Unknown.annotate({
                                          description:
                                            '<p>The priority for the launch template override. The highest priority is launched first.</p> <p>If the On-Demand <code>AllocationStrategy</code> is set to <code>prioritized</code>, EC2 Fleet uses priority to determine which launch template override to use first in fulfilling On-Demand capacity.</p> <p>If the Spot <code>AllocationStrategy</code> is set to <code>capacity-optimized-prioritized</code>, EC2 Fleet uses priority on a best-effort basis to determine which launch template override to use in fulfilling Spot capacity, but optimizes for capacity first.</p> <p>Valid values are whole numbers starting at <code>0</code>. The lower the number, the higher the priority. If no number is set, the launch template override has the lowest priority. You can set the same priority for different launch template overrides.</p>',
                                        }),
                                      )(input),
                                    ),
                                  ),
                              ),
                              Placement: Schema.optionalKey(
                                Schema.Struct({
                                  AvailabilityZone: Schema.optionalKey(
                                    (() => {
                                      const M0 = StringSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  Affinity: Schema.optionalKey(
                                    (() => {
                                      const M0 = StringSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  GroupName: Schema.optionalKey(
                                    (() => {
                                      const M0 = PlacementGroupNameSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          "The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.",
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  PartitionNumber: Schema.optionalKey(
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
                                                '<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  HostId: Schema.optionalKey(
                                    (() => {
                                      const M0 = StringSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  Tenancy: Schema.optionalKey(
                                    (() => {
                                      const M0 = TenancySchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  SpreadDomain: Schema.optionalKey(
                                    (() => {
                                      const M0 = StringSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description: 'Reserved for future use.',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  HostResourceGroupArn: Schema.optionalKey(
                                    (() => {
                                      const M0 = StringSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  GroupId: Schema.optionalKey(
                                    (() => {
                                      const M0 = PlacementGroupIdSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          "The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.",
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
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
                                    description: 'Describes the placement of an instance.',
                                  })
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Schema.is(
                                        Schema.Unknown.annotate({
                                          description:
                                            'The location where the instance launched, if applicable.',
                                        }),
                                      )(input),
                                    ),
                                  ),
                              ),
                              InstanceRequirements: Schema.optionalKey(
                                Schema.Struct({
                                  VCpuCount: Schema.Struct({
                                    Min: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                                                'The minimum number of vCPUs. To specify no minimum limit, specify <code>0</code>.',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                    Max: Schema.optionalKey(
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
                                                  'The maximum number of vCPUs. To specify no maximum limit, omit this parameter.',
                                              }),
                                            )(input),
                                          ),
                                        ),
                                    ),
                                  })
                                    .annotate({
                                      description: 'The minimum and maximum number of vCPUs.',
                                    })
                                    .check(
                                      Schema.makeFilter((input) =>
                                        Schema.is(
                                          Schema.Unknown.annotate({
                                            description: 'The minimum and maximum number of vCPUs.',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  MemoryMiB: Schema.Struct({
                                    Min: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                                                'The minimum amount of memory, in MiB. To specify no minimum limit, specify <code>0</code>.',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                    Max: Schema.optionalKey(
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
                                                  'The maximum amount of memory, in MiB. To specify no maximum limit, omit this parameter.',
                                              }),
                                            )(input),
                                          ),
                                        ),
                                    ),
                                  })
                                    .annotate({
                                      description:
                                        'The minimum and maximum amount of memory, in MiB.',
                                    })
                                    .check(
                                      Schema.makeFilter((input) =>
                                        Schema.is(
                                          Schema.Unknown.annotate({
                                            description:
                                              'The minimum and maximum amount of memory, in MiB.',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  CpuManufacturers: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          (() => {
                                            const M0 = CpuManufacturerSchema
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
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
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
                                              "<p>The CPU manufacturers to include.</p> <ul> <li> <p>For instance types with Intel CPUs, specify <code>intel</code>.</p> </li> <li> <p>For instance types with AMD CPUs, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services CPUs, specify <code>amazon-web-services</code>.</p> </li> </ul> <note> <p>Don't confuse the CPU manufacturer with the CPU architecture. Instances will be launched with a compatible CPU architecture based on the Amazon Machine Image (AMI) that you specify in your launch template.</p> </note> <p>Default: Any manufacturer</p>",
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                  MemoryGiBPerVCpu: Schema.optionalKey(
                                    Schema.Struct({
                                      Min: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        )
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
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    'The minimum amount of memory per vCPU, in GiB. To specify no minimum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                      Max: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        )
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
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    'The maximum amount of memory per vCPU, in GiB. To specify no maximum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                    })
                                      .annotate({
                                        description:
                                          'The minimum and maximum amount of memory per vCPU, in GiB.',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>The minimum and maximum amount of memory per vCPU, in GiB.</p> <p>Default: No minimum or maximum limits</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  ExcludedInstanceTypes: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          (() => {
                                            const M0 = ExcludedInstanceTypeSchema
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
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
                                      ),
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Schema.is(
                                          Schema.Unknown.annotate({
                                            description:
                                              "<p>The instance types to exclude.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to exclude an instance family, type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will exclude the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will exclude all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>ExcludedInstanceTypes</code>, you can't specify <code>AllowedInstanceTypes</code>.</p> </note> <p>Default: No excluded instance types</p>",
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                  InstanceGenerations: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          (() => {
                                            const M0 = InstanceGenerationSchema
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
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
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
                                              '<p>Indicates whether current or previous generation instance types are included. The current generation instance types are recommended for use. Current generation instance types are typically the latest two to three generations in each instance family. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">Instance types</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>For current generation instance types, specify <code>current</code>.</p> <p>For previous generation instance types, specify <code>previous</code>.</p> <p>Default: Current and previous generation instance types</p>',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                  SpotMaxPricePercentageOverLowestPrice: Schema.optionalKey(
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
                                                '<p>The price protection threshold for Spot Instance. This is the maximum you’ll pay for an Spot Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>100</code> </p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  OnDemandMaxPricePercentageOverLowestPrice: Schema.optionalKey(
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
                                                '<p>The price protection threshold for On-Demand Instances. This is the maximum you’ll pay for an On-Demand Instance, expressed as a percentage above the least expensive current generation M, C, or R instance type with your specified attributes. When Amazon EC2 selects instance types with your attributes, it excludes instance types priced above your threshold.</p> <p>The parameter accepts an integer, which Amazon EC2 interprets as a percentage.</p> <p>To turn off price protection, specify a high value, such as <code>999999</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetInstanceTypesFromInstanceRequirements.html">GetInstanceTypesFromInstanceRequirements</a>.</p> <note> <p>If you set <code>TargetCapacityUnitType</code> to <code>vcpu</code> or <code>memory-mib</code>, the price protection threshold is applied based on the per-vCPU or per-memory price instead of the per-instance price.</p> </note> <p>Default: <code>20</code> </p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  BareMetal: Schema.optionalKey(
                                    (() => {
                                      const M0 = BareMetalSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>Indicates whether bare metal instance types must be included, excluded, or required.</p> <ul> <li> <p>To include bare metal instance types, specify <code>included</code>.</p> </li> <li> <p>To require only bare metal instance types, specify <code>required</code>.</p> </li> <li> <p>To exclude bare metal instance types, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>excluded</code> </p>',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  BurstablePerformance: Schema.optionalKey(
                                    (() => {
                                      const M0 = BurstablePerformanceSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>Indicates whether burstable performance T instance types are included, excluded, or required. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html">Burstable performance instances</a>.</p> <ul> <li> <p>To include burstable performance instance types, specify <code>included</code>.</p> </li> <li> <p>To require only burstable performance instance types, specify <code>required</code>.</p> </li> <li> <p>To exclude burstable performance instance types, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>excluded</code> </p>',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  RequireHibernateSupport: Schema.optionalKey(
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
                                                '<p>Indicates whether instance types must support hibernation for On-Demand Instances.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetSpotPlacementScores.html">GetSpotPlacementScores</a>.</p> <p>Default: <code>false</code> </p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  NetworkInterfaceCount: Schema.optionalKey(
                                    Schema.Struct({
                                      Min: Schema.optionalKey(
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
                                                    'The minimum number of network interfaces. To specify no minimum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                      Max: Schema.optionalKey(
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
                                                    'The maximum number of network interfaces. To specify no maximum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                    })
                                      .annotate({
                                        description:
                                          'The minimum and maximum number of network interfaces.',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>The minimum and maximum number of network interfaces.</p> <p>Default: No minimum or maximum limits</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  LocalStorage: Schema.optionalKey(
                                    (() => {
                                      const M0 = LocalStorageSchema
                                      const M1 = Schema.Unknown.annotate({
                                        description:
                                          '<p>Indicates whether instance types with instance store volumes are included, excluded, or required. For more information, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html">Amazon EC2 instance store</a> in the <i>Amazon EC2 User Guide</i>.</p> <ul> <li> <p>To include instance types with instance store volumes, specify <code>included</code>.</p> </li> <li> <p>To require only instance types with instance store volumes, specify <code>required</code>.</p> </li> <li> <p>To exclude instance types with instance store volumes, specify <code>excluded</code>.</p> </li> </ul> <p>Default: <code>included</code> </p>',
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
                                                      new SchemaIssue.InvalidValue(
                                                        undefined,
                                                        merged,
                                                      ),
                                                    )
                                              }),
                                            ),
                                          ),
                                          encode: SchemaGetter.passthrough({ strict: false }),
                                        }),
                                      )
                                    })(),
                                  ),
                                  LocalStorageTypes: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          (() => {
                                            const M0 = LocalStorageTypeSchema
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
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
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
                                              '<p>The type of local storage that is required.</p> <ul> <li> <p>For instance types with hard disk drive (HDD) storage, specify <code>hdd</code>.</p> </li> <li> <p>For instance types with solid state drive (SSD) storage, specify <code>ssd</code>.</p> </li> </ul> <p>Default: <code>hdd</code> and <code>ssd</code> </p>',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                  TotalLocalStorageGB: Schema.optionalKey(
                                    Schema.Struct({
                                      Min: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        )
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
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    'The minimum amount of total local storage, in GB. To specify no minimum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                      Max: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        )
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
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    'The maximum amount of total local storage, in GB. To specify no maximum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                    })
                                      .annotate({
                                        description:
                                          'The minimum and maximum amount of total local storage, in GB.',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>The minimum and maximum amount of total local storage, in GB.</p> <p>Default: No minimum or maximum limits</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  BaselineEbsBandwidthMbps: Schema.optionalKey(
                                    Schema.Struct({
                                      Min: Schema.optionalKey(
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
                                                    'The minimum baseline bandwidth, in Mbps. To specify no minimum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                      Max: Schema.optionalKey(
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
                                                    'The maximum baseline bandwidth, in Mbps. To specify no maximum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                    })
                                      .annotate({
                                        description:
                                          'The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>The minimum and maximum baseline bandwidth to Amazon EBS, in Mbps. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-optimized.html">Amazon EBS–optimized instances</a> in the <i>Amazon EC2 User Guide</i>.</p> <p>Default: No minimum or maximum limits</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  AcceleratorTypes: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          (() => {
                                            const M0 = AcceleratorTypeSchema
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
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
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
                                              '<p>The accelerator types that must be on the instance type.</p> <ul> <li> <p>To include instance types with GPU hardware, specify <code>gpu</code>.</p> </li> <li> <p>To include instance types with FPGA hardware, specify <code>fpga</code>.</p> </li> <li> <p>To include instance types with inference hardware, specify <code>inference</code>.</p> </li> </ul> <p>Default: Any accelerator type</p>',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                  AcceleratorCount: Schema.optionalKey(
                                    Schema.Struct({
                                      Min: Schema.optionalKey(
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
                                                    'The minimum number of accelerators. To specify no minimum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                      Max: Schema.optionalKey(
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
                                                    'The maximum number of accelerators. To specify no maximum limit, omit this parameter. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                    })
                                      .annotate({
                                        description:
                                          'The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance. To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>The minimum and maximum number of accelerators (GPUs, FPGAs, or Amazon Web Services Inferentia chips) on an instance.</p> <p>To exclude accelerator-enabled instance types, set <code>Max</code> to <code>0</code>.</p> <p>Default: No minimum or maximum limits</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  AcceleratorManufacturers: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          (() => {
                                            const M0 = AcceleratorManufacturerSchema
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
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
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
                                              '<p>Indicates whether instance types must have accelerators by specific manufacturers.</p> <ul> <li> <p>For instance types with NVIDIA devices, specify <code>nvidia</code>.</p> </li> <li> <p>For instance types with AMD devices, specify <code>amd</code>.</p> </li> <li> <p>For instance types with Amazon Web Services devices, specify <code>amazon-web-services</code>.</p> </li> <li> <p>For instance types with Xilinx devices, specify <code>xilinx</code>.</p> </li> </ul> <p>Default: Any manufacturer</p>',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                  AcceleratorNames: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          (() => {
                                            const M0 = AcceleratorNameSchema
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
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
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
                                              '<p>The accelerators that must be on the instance type.</p> <ul> <li> <p>For instance types with NVIDIA A100 GPUs, specify <code>a100</code>.</p> </li> <li> <p>For instance types with NVIDIA V100 GPUs, specify <code>v100</code>.</p> </li> <li> <p>For instance types with NVIDIA K80 GPUs, specify <code>k80</code>.</p> </li> <li> <p>For instance types with NVIDIA T4 GPUs, specify <code>t4</code>.</p> </li> <li> <p>For instance types with NVIDIA M60 GPUs, specify <code>m60</code>.</p> </li> <li> <p>For instance types with AMD Radeon Pro V520 GPUs, specify <code>radeon-pro-v520</code>.</p> </li> <li> <p>For instance types with Xilinx VU9P FPGAs, specify <code> vu9p</code>.</p> </li> <li> <p>For instance types with Amazon Web Services Inferentia chips, specify <code>inferentia</code>.</p> </li> <li> <p>For instance types with NVIDIA GRID K520 GPUs, specify <code>k520</code>.</p> </li> </ul> <p>Default: Any accelerator</p>',
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                  AcceleratorTotalMemoryMiB: Schema.optionalKey(
                                    Schema.Struct({
                                      Min: Schema.optionalKey(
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
                                                    'The minimum amount of accelerator memory, in MiB. To specify no minimum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                      Max: Schema.optionalKey(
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
                                                    'The maximum amount of accelerator memory, in MiB. To specify no maximum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                    })
                                      .annotate({
                                        description:
                                          'The minimum and maximum amount of total accelerator memory, in MiB.',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>The minimum and maximum amount of total accelerator memory, in MiB.</p> <p>Default: No minimum or maximum limits</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  NetworkBandwidthGbps: Schema.optionalKey(
                                    Schema.Struct({
                                      Min: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        )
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
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    'The minimum amount of network bandwidth, in Gbps. To specify no minimum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                      Max: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        )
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
                                            Schema.makeFilter((input) =>
                                              Schema.is(
                                                Schema.Unknown.annotate({
                                                  description:
                                                    'The maximum amount of network bandwidth, in Gbps. To specify no maximum limit, omit this parameter.',
                                                }),
                                              )(input),
                                            ),
                                          ),
                                      ),
                                    })
                                      .annotate({
                                        description:
                                          '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <note> <p>Setting the minimum bandwidth does not guarantee that your instance will achieve the minimum bandwidth. Amazon EC2 will identify instance types that support the specified minimum bandwidth, but the actual bandwidth of your instance might go below the specified minimum at times. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html#available-instance-bandwidth">Available instance bandwidth</a> in the <i>Amazon EC2 User Guide</i>.</p> </note>',
                                      })
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Schema.is(
                                            Schema.Unknown.annotate({
                                              description:
                                                '<p>The minimum and maximum amount of network bandwidth, in gigabits per second (Gbps).</p> <p>Default: No minimum or maximum limits</p>',
                                            }),
                                          )(input),
                                        ),
                                      ),
                                  ),
                                  AllowedInstanceTypes: Schema.optionalKey(
                                    Schema.Unknown.pipe(
                                      Schema.decodeTo(
                                        Schema.Unknown,
                                        SchemaTransformation.transform<unknown, unknown>({
                                          decode: (input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          encode: (output) => output,
                                        }),
                                      ),
                                      Schema.decodeTo(
                                        Schema.Array(
                                          (() => {
                                            const M0 = AllowedInstanceTypeSchema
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
                                                            new SchemaIssue.InvalidValue(
                                                              undefined,
                                                              merged,
                                                            ),
                                                          )
                                                    }),
                                                  ),
                                                ),
                                                encode: SchemaGetter.passthrough({ strict: false }),
                                              }),
                                            )
                                          })(),
                                        ).check(Schema.isMinLength(0), Schema.isMaxLength(400)),
                                      ),
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Schema.is(
                                          Schema.Unknown.annotate({
                                            description:
                                              "<p>The instance types to apply your specified attributes against. All other instance types are ignored, even if they match your specified attributes.</p> <p>You can use strings with one or more wild cards, represented by an asterisk (<code>*</code>), to allow an instance type, size, or generation. The following are examples: <code>m5.8xlarge</code>, <code>c5*.*</code>, <code>m5a.*</code>, <code>r*</code>, <code>*3*</code>.</p> <p>For example, if you specify <code>c5*</code>,Amazon EC2 will allow the entire C5 instance family, which includes all C5a and C5n instance types. If you specify <code>m5a.*</code>, Amazon EC2 will allow all the M5a instance types, but not the M5n instance types.</p> <note> <p>If you specify <code>AllowedInstanceTypes</code>, you can't specify <code>ExcludedInstanceTypes</code>.</p> </note> <p>Default: All instance types</p>",
                                          }),
                                        )(input),
                                      ),
                                    ),
                                  ),
                                })
                                  .annotate({
                                    description:
                                      '<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with these attributes.</p> <p>When you specify multiple attributes, you get instance types that satisfy all of the specified attributes. If you specify multiple values for an attribute, you get instance types that satisfy any of the specified values.</p> <p>To limit the list of instance types from which Amazon EC2 can identify matching instance types, you can use one of the following parameters, but not both in the same request:</p> <ul> <li> <p> <code>AllowedInstanceTypes</code> - The instance types to include in the list. All other instance types are ignored, even if they match your specified attributes.</p> </li> <li> <p> <code>ExcludedInstanceTypes</code> - The instance types to exclude from the list, even if they match your specified attributes.</p> </li> </ul> <note> <p>You must specify <code>VCpuCount</code> and <code>MemoryMiB</code>. All other attributes are optional. Any unspecified optional attribute is set to its default.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for EC2 Fleet</a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-fleet-attribute-based-instance-type-selection.html">Attribute-based instance type selection for Spot Fleet</a>, and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/spot-placement-score.html">Spot placement score</a> in the <i>Amazon EC2 User Guide</i>.</p>',
                                  })
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Schema.is(
                                        Schema.Unknown.annotate({
                                          description:
                                            "<p>The attributes for the instance types. When you specify instance attributes, Amazon EC2 will identify instance types with those attributes.</p> <note> <p>If you specify <code>InstanceRequirements</code>, you can't specify <code>InstanceType</code>.</p> </note>",
                                        }),
                                      )(input),
                                    ),
                                  ),
                              ),
                              ImageId: Schema.optionalKey(
                                (() => {
                                  const M0 = ImageIdSchema
                                  const M1 = Schema.Unknown.annotate({
                                    description:
                                      'The ID of the AMI. An AMI is required to launch an instance. The AMI ID must be specified here or in the launch template.',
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
                                description: 'Describes overrides for a launch template.',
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
                                '<p>Any parameters that you specify override the same parameters in the launch template.</p> <p>For fleets of type <code>request</code> and <code>maintain</code>, a maximum of 300 items is allowed across all launch templates.</p>',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({ description: 'Describes a launch template and overrides.' })
                    .check(Schema.makeFilter((input) => Schema.is(Schema.Unknown)(input))),
                ).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
              ),
            ),
          ),
          FleetId: Schema.String,
          TargetCapacitySpecification: Schema.optionalKey(
            Schema.Struct({
              TotalTargetCapacity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                          'The number of units to request, filled using <code>DefaultTargetCapacityType</code>.',
                      }),
                    )(input),
                  ),
                ),
              OnDemandTargetCapacity: Schema.optionalKey(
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
                          description: 'The number of On-Demand units to request.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              SpotTargetCapacity: Schema.optionalKey(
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
                          description: 'The number of Spot units to request.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              DefaultTargetCapacityType: Schema.optionalKey(
                (() => {
                  const M0 = DefaultTargetCapacityTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The default <code>TotalTargetCapacity</code>, which is either <code>Spot</code> or <code>On-Demand</code>.',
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
              TargetCapacityUnitType: Schema.optionalKey(
                (() => {
                  const M0 = TargetCapacityUnitTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The unit for the target capacity. <code>TargetCapacityUnitType</code> can only be specified when <code>InstanceRequirements</code> is specified.</p> <p>Default: <code>units</code> (translates to number of instances)</p>',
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
            }).annotate({
              description:
                '<p>The number of units to request. You can choose to set the target capacity as the number of instances. Or you can set the target capacity to a performance characteristic that is important to your application workload, such as vCPUs, memory, or I/O. If the request type is <code>maintain</code>, you can specify a target capacity of 0 and add capacity later.</p> <p>You can use the On-Demand Instance <code>MaxTotalPrice</code> parameter, the Spot Instance <code>MaxTotalPrice</code> parameter, or both parameters to ensure that your fleet cost does not exceed your budget. If you set a maximum price per hour for the On-Demand Instances and Spot Instances in your request, EC2 Fleet will launch instances until it reaches the maximum amount that you\'re willing to pay. When the maximum amount you\'re willing to pay is reached, the fleet stops launching instances even if it hasn’t met the target capacity. The <code>MaxTotalPrice</code> parameters are located in <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_OnDemandOptionsRequest">OnDemandOptionsRequest</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SpotOptionsRequest">SpotOptionsRequest</a>.</p>',
            }),
          ),
          Context: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyFleet'),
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
    '/#Action=ModifyFleet',
    describeRoute({
      operationId: 'POST_ModifyFleet',
      description:
        '<p>Modifies the specified EC2 Fleet.</p> <p>You can only modify an EC2 Fleet request of type <code>maintain</code>.</p> <p>While the EC2 Fleet is being modified, it is in the <code>modifying</code> state.</p> <p>To scale up your EC2 Fleet, increase its target capacity. The EC2 Fleet launches the additional Spot Instances according to the allocation strategy for the EC2 Fleet request. If the allocation strategy is <code>lowest-price</code>, the EC2 Fleet launches instances using the Spot Instance pool with the lowest price. If the allocation strategy is <code>diversified</code>, the EC2 Fleet distributes the instances across the Spot Instance pools. If the allocation strategy is <code>capacity-optimized</code>, EC2 Fleet launches instances from Spot Instance pools with optimal capacity for the number of instances that are launching.</p> <p>To scale down your EC2 Fleet, decrease its target capacity. First, the EC2 Fleet cancels any open requests that exceed the new target capacity. You can request that the EC2 Fleet terminate Spot Instances until the size of the fleet no longer exceeds the new target capacity. If the allocation strategy is <code>lowest-price</code>, the EC2 Fleet terminates the instances with the highest price per unit. If the allocation strategy is <code>capacity-optimized</code>, the EC2 Fleet terminates the instances in the Spot Instance pools that have the least available Spot Instance capacity. If the allocation strategy is <code>diversified</code>, the EC2 Fleet terminates instances across the Spot Instance pools. Alternatively, you can request that the EC2 Fleet keep the fleet at its current size, but not replace any Spot Instances that are interrupted or that you terminate manually.</p> <p>If you are finished with your EC2 Fleet for now, but will use it again later, you can set the target capacity to 0.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ModifyFleetResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyFleet'),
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
