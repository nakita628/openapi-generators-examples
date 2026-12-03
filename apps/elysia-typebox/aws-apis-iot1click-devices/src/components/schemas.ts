import { t } from 'elysia'

export const StringMin12Max40Schema = t.String({ minLength: 12, maxLength: 40 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ClaimDevicesByClaimCodeResponseSchema = t.Object({
  ClaimCode: t.Optional(t.Intersect([StringMin12Max40Schema, t.Unknown()])),
  Total: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
})

export const InvalidRequestExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const StringSchema = t.String()

export const DeviceAttributesSchema = t.Record(t.String(), StringSchema, {
  description: '\n DeviceAttributes is a string-to-string map specified by the user.',
})

export const BooleanSchema = t.Boolean()

export const DoubleMin0Max100Schema = t.Number({ format: 'double' })

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const DeviceDescriptionSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Attributes: t.Optional(t.Intersect([DeviceAttributesSchema, t.Unknown()])),
  DeviceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  RemainingLife: t.Optional(t.Intersect([DoubleMin0Max100Schema, t.Unknown()])),
  Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const DescribeDeviceResponseSchema = t.Object({
  DeviceDescription: t.Optional(t.Intersect([DeviceDescriptionSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const FinalizeDeviceClaimResponseSchema = t.Object({
  State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PreconditionFailedExceptionSchema = t.Unknown()

export const ResourceConflictExceptionSchema = t.Unknown()

export const DeviceMethodSchema = t.Object({
  DeviceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  MethodName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfDeviceMethodSchema = t.Array(DeviceMethodSchema)

export const GetDeviceMethodsResponseSchema = t.Object({
  DeviceMethods: t.Optional(t.Intersect([ListOfDeviceMethodSchema, t.Unknown()])),
})

export const InitiateDeviceClaimResponseSchema = t.Object({
  State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InvokeDeviceMethodResponseSchema = t.Object({
  DeviceMethodResponse: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RangeNotSatisfiableExceptionSchema = t.Unknown()

export const AttributesSchema = t.Object({})

export const DeviceSchema = t.Object({
  Attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  DeviceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeviceEventSchema = t.Object({
  Device: t.Optional(t.Intersect([DeviceSchema, t.Unknown()])),
  StdEvent: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfDeviceEventSchema = t.Array(DeviceEventSchema)

export const ListDeviceEventsResponseSchema = t.Object({
  Events: t.Optional(t.Intersect([ListOfDeviceEventSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfDeviceDescriptionSchema = t.Array(DeviceDescriptionSchema)

export const ListDevicesResponseSchema = t.Object({
  Devices: t.Optional(t.Intersect([ListOfDeviceDescriptionSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const UnclaimDeviceResponseSchema = t.Object({
  State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateDeviceStateResponseSchema = t.Object({})

export const ClaimDevicesByClaimCodeRequestSchema = t.Object(
  {},
  { title: 'ClaimDevicesByClaimCodeRequest' },
)

export const DescribeDeviceRequestSchema = t.Object({}, { title: 'DescribeDeviceRequest' })

export const FinalizeDeviceClaimRequestSchema = t.Object(
  { Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])) },
  { title: 'FinalizeDeviceClaimRequest' },
)

export const GetDeviceMethodsRequestSchema = t.Object({}, { title: 'GetDeviceMethodsRequest' })

export const InitiateDeviceClaimRequestSchema = t.Object(
  {},
  { title: 'InitiateDeviceClaimRequest' },
)

export const InvokeDeviceMethodRequestSchema = t.Object(
  {
    DeviceMethod: t.Optional(t.Intersect([DeviceMethodSchema, t.Unknown()])),
    DeviceMethodParameters: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'InvokeDeviceMethodRequest' },
)

export const TimestampIso8601Schema = t.Date()

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListDeviceEventsRequestSchema = t.Object({}, { title: 'ListDeviceEventsRequest' })

export const ListDevicesRequestSchema = t.Object({}, { title: 'ListDevicesRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([MapOfStringSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UnclaimDeviceRequestSchema = t.Object({}, { title: 'UnclaimDeviceRequest' })

export const ListOfStringSchema = t.Array(StringSchema)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDeviceStateRequestSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'UpdateDeviceStateRequest' },
)
