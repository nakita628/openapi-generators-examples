import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringMin12Max40Schema = v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(40))

export type StringMin12Max40 = v.InferOutput<typeof StringMin12Max40Schema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ClaimDevicesByClaimCodeResponseSchema = v.partial(
  v.object({
    ClaimCode: v.intersect([
      StringMin12Max40Schema,
      v.pipe(v.any(), v.description('The claim code provided by the device manufacturer.')),
    ]),
    Total: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of devices associated with the claim code that has been processed in\n the claim request.',
        ),
      ),
    ]),
  }),
)

export type ClaimDevicesByClaimCodeResponse = v.InferOutput<
  typeof ClaimDevicesByClaimCodeResponseSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenException = v.InferOutput<typeof ForbiddenExceptionSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const DeviceAttributesSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.description('\n DeviceAttributes is a string-to-string map specified by the user.'),
)

export type DeviceAttributes = v.InferOutput<typeof DeviceAttributesSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const DoubleMin0Max100Schema = v.number()

export type DoubleMin0Max100 = v.InferOutput<typeof DoubleMin0Max100Schema>

export const MapOfStringSchema = v.record(v.string(), StringSchema)

export type MapOfString = v.InferOutput<typeof MapOfStringSchema>

export const DeviceDescriptionSchema = v.partial(
  v.object({
    Arn: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ARN of the device.'))]),
    Attributes: v.intersect([
      DeviceAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of zero or more elements of DeviceAttribute objects providing\n user specified device attributes.',
        ),
      ),
    ]),
    DeviceId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the device.')),
    ]),
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('A Boolean value indicating whether or not the device is enabled.'),
      ),
    ]),
    RemainingLife: v.intersect([
      DoubleMin0Max100Schema,
      v.pipe(
        v.any(),
        v.description(
          'A value between 0 and 1 inclusive, representing the fraction of life remaining for the\n device.',
        ),
      ),
    ]),
    Type: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The type of the device, such as "button".')),
    ]),
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description('The tags currently associated with the AWS IoT 1-Click device.'),
      ),
    ]),
  }),
)

export type DeviceDescription = v.InferOutput<typeof DeviceDescriptionSchema>

export const DescribeDeviceResponseSchema = v.partial(
  v.object({
    DeviceDescription: v.intersect([
      DeviceDescriptionSchema,
      v.pipe(v.any(), v.description('Device details.')),
    ]),
  }),
)

export type DescribeDeviceResponse = v.InferOutput<typeof DescribeDeviceResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const FinalizeDeviceClaimResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The device's final claim state.")),
    ]),
  }),
)

export type FinalizeDeviceClaimResponse = v.InferOutput<typeof FinalizeDeviceClaimResponseSchema>

export const PreconditionFailedExceptionSchema = v.any()

export type PreconditionFailedException = v.InferOutput<typeof PreconditionFailedExceptionSchema>

export const ResourceConflictExceptionSchema = v.any()

export type ResourceConflictException = v.InferOutput<typeof ResourceConflictExceptionSchema>

export const DeviceMethodSchema = v.partial(
  v.object({
    DeviceType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The type of the device, such as "button".')),
    ]),
    MethodName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the method applicable to the deviceType.')),
    ]),
  }),
)

export type DeviceMethod = v.InferOutput<typeof DeviceMethodSchema>

export const ListOfDeviceMethodSchema = v.array(DeviceMethodSchema)

export type ListOfDeviceMethod = v.InferOutput<typeof ListOfDeviceMethodSchema>

export const GetDeviceMethodsResponseSchema = v.partial(
  v.object({
    DeviceMethods: v.intersect([
      ListOfDeviceMethodSchema,
      v.pipe(v.any(), v.description('List of available device APIs.')),
    ]),
  }),
)

export type GetDeviceMethodsResponse = v.InferOutput<typeof GetDeviceMethodsResponseSchema>

export const InitiateDeviceClaimResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The device's final claim state.")),
    ]),
  }),
)

export type InitiateDeviceClaimResponse = v.InferOutput<typeof InitiateDeviceClaimResponseSchema>

export const InvokeDeviceMethodResponseSchema = v.partial(
  v.object({
    DeviceMethodResponse: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A JSON encoded string containing the device method response.'),
      ),
    ]),
  }),
)

export type InvokeDeviceMethodResponse = v.InferOutput<typeof InvokeDeviceMethodResponseSchema>

export const RangeNotSatisfiableExceptionSchema = v.any()

export type RangeNotSatisfiableException = v.InferOutput<typeof RangeNotSatisfiableExceptionSchema>

export const AttributesSchema = v.partial(v.object({}))

export type Attributes = v.InferOutput<typeof AttributesSchema>

export const DeviceSchema = v.partial(
  v.object({
    Attributes: v.intersect([
      AttributesSchema,
      v.pipe(
        v.any(),
        v.description('The user specified attributes associated with the device for an event.'),
      ),
    ]),
    DeviceId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier of the device.')),
    ]),
    Type: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The device type, such as "button".')),
    ]),
  }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceEventSchema = v.partial(
  v.object({
    Device: v.intersect([
      DeviceSchema,
      v.pipe(
        v.any(),
        v.description('An object representing the device associated with the event.'),
      ),
    ]),
    StdEvent: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A serialized JSON object representing the device-type specific event.'),
      ),
    ]),
  }),
)

export type DeviceEvent = v.InferOutput<typeof DeviceEventSchema>

export const ListOfDeviceEventSchema = v.array(DeviceEventSchema)

export type ListOfDeviceEvent = v.InferOutput<typeof ListOfDeviceEventSchema>

export const ListDeviceEventsResponseSchema = v.partial(
  v.object({
    Events: v.intersect([
      ListOfDeviceEventSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of zero or more elements describing the event(s) associated with the\n device.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
    ]),
  }),
)

export type ListDeviceEventsResponse = v.InferOutput<typeof ListDeviceEventsResponseSchema>

export const ListOfDeviceDescriptionSchema = v.array(DeviceDescriptionSchema)

export type ListOfDeviceDescription = v.InferOutput<typeof ListOfDeviceDescriptionSchema>

export const ListDevicesResponseSchema = v.partial(
  v.object({
    Devices: v.intersect([
      ListOfDeviceDescriptionSchema,
      v.pipe(v.any(), v.description('A list of devices.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The token to retrieve the next set of results.')),
    ]),
  }),
)

export type ListDevicesResponse = v.InferOutput<typeof ListDevicesResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const UnclaimDeviceResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description("The device's final claim state.")),
    ]),
  }),
)

export type UnclaimDeviceResponse = v.InferOutput<typeof UnclaimDeviceResponseSchema>

export const UpdateDeviceStateResponseSchema = v.partial(v.object({}))

export type UpdateDeviceStateResponse = v.InferOutput<typeof UpdateDeviceStateResponseSchema>

export const ClaimDevicesByClaimCodeRequestSchema = v.partial(v.object({}))

export type ClaimDevicesByClaimCodeRequest = v.InferOutput<
  typeof ClaimDevicesByClaimCodeRequestSchema
>

export const DescribeDeviceRequestSchema = v.partial(v.object({}))

export type DescribeDeviceRequest = v.InferOutput<typeof DescribeDeviceRequestSchema>

export const FinalizeDeviceClaimRequestSchema = v.partial(
  v.object({
    Tags: v.intersect([
      MapOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        ),
      ),
    ]),
  }),
)

export type FinalizeDeviceClaimRequest = v.InferOutput<typeof FinalizeDeviceClaimRequestSchema>

export const GetDeviceMethodsRequestSchema = v.partial(v.object({}))

export type GetDeviceMethodsRequest = v.InferOutput<typeof GetDeviceMethodsRequestSchema>

export const InitiateDeviceClaimRequestSchema = v.partial(v.object({}))

export type InitiateDeviceClaimRequest = v.InferOutput<typeof InitiateDeviceClaimRequestSchema>

export const InvokeDeviceMethodRequestSchema = v.partial(
  v.object({
    DeviceMethod: v.intersect([
      DeviceMethodSchema,
      v.pipe(v.any(), v.description('The device method to invoke.')),
    ]),
    DeviceMethodParameters: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A JSON encoded string containing the device method request parameters.'),
      ),
    ]),
  }),
)

export type InvokeDeviceMethodRequest = v.InferOutput<typeof InvokeDeviceMethodRequestSchema>

export const TimestampIso8601Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampIso8601 = v.InferOutput<typeof TimestampIso8601Schema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDeviceEventsRequestSchema = v.partial(v.object({}))

export type ListDeviceEventsRequest = v.InferOutput<typeof ListDeviceEventsRequestSchema>

export const ListDevicesRequestSchema = v.partial(v.object({}))

export type ListDevicesRequest = v.InferOutput<typeof ListDevicesRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    MapOfStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UnclaimDeviceRequestSchema = v.partial(v.object({}))

export type UnclaimDeviceRequest = v.InferOutput<typeof UnclaimDeviceRequestSchema>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDeviceStateRequestSchema = v.partial(
  v.object({
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('If true, the device is enabled. If false, the device is\n disabled.'),
      ),
    ]),
  }),
)

export type UpdateDeviceStateRequest = v.InferOutput<typeof UpdateDeviceStateRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putClaimsClaimCodeHandler = defineHandler({
  param: v.object({ claimCode: v.string() }),
  header: v.partial(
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
  response: ClaimDevicesByClaimCodeResponseSchema,
})

export const getDevicesDeviceIdHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  header: v.partial(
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
  response: DescribeDeviceResponseSchema,
})

export const putDevicesDeviceIdFinalizeClaimHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
        ),
      ),
    }),
  ),
  response: FinalizeDeviceClaimResponseSchema,
})

export const getDevicesDeviceIdMethodsHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  header: v.partial(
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
  response: GetDeviceMethodsResponseSchema,
})

export const postDevicesDeviceIdMethodsHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      deviceMethod: v.pipe(
        v.partial(
          v.object({
            DeviceType: v.intersect([
              StringSchema,
              v.pipe(v.any(), v.description('The type of the device, such as "button".')),
            ]),
            MethodName: v.intersect([
              StringSchema,
              v.pipe(
                v.any(),
                v.description('The name of the method applicable to the deviceType.'),
              ),
            ]),
          }),
        ),
        v.description('The device method to invoke.'),
      ),
      deviceMethodParameters: v.pipe(
        v.string(),
        v.description('A JSON encoded string containing the device method request parameters.'),
      ),
    }),
  ),
  response: InvokeDeviceMethodResponseSchema,
})

export const putDevicesDeviceIdInitiateClaimHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  header: v.partial(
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
  response: InitiateDeviceClaimResponseSchema,
})

export const getDevicesDeviceIdEventsFromTimeStampToTimeStampHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  query: v.object({
    fromTimeStamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
    ),
    nextToken: v.optional(v.string()),
    toTimeStamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  header: v.partial(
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
  response: ListDeviceEventsResponseSchema,
})

export const getDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      deviceType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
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
  response: ListDevicesResponseSchema,
})

export const putDevicesDeviceIdUnclaimHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  header: v.partial(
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
  response: UnclaimDeviceResponseSchema,
})

export const putDevicesDeviceIdStateHandler = defineHandler({
  param: v.object({ deviceId: v.string() }),
  header: v.partial(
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
  json: v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('If true, the device is enabled. If false, the device is\n disabled.'),
      ),
    }),
  ),
  response: UpdateDeviceStateResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  header: v.partial(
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
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  header: v.partial(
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
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), StringSchema),
      v.description(
        '<p>A collection of key/value pairs defining the resource tags. For example, {\n "tags": {"key1": "value1", "key2": "value2"} }. For more information, see <a href="https://aws.amazon.com/answers/account-management/aws-tagging-strategies/">AWS\n Tagging Strategies</a>.</p><p>\n \n </p>',
      ),
    ),
  }),
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ 'resource-arn': v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
    ),
  }),
  header: v.partial(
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
})
