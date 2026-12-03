import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BatchPortalEntrySchema = z
  .object({
    flagState: z
      .enum(['ABSENT', 'OFF', 'ON'])
      .meta({ description: 'The flag state for this portal (e.g. ON or OFF)', examples: [null] }),
    portalId: z.int32().meta({ description: 'The ID of the portal', examples: [null] }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'BatchPortalEntry' })

export type BatchPortalEntry = z.infer<typeof BatchPortalEntrySchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const FlagPutRequestSchema = z
  .object({
    defaultState: z
      .enum(['ABSENT', 'OFF', 'ON'])
      .meta({
        description:
          'The state that the flag should have if there are no overrides for a particular portal',
        examples: [null],
      }),
    overrideState: z
      .enum(['ABSENT', 'OFF', 'ON'])
      .meta({
        description:
          'A flag value that supercedes all other overrides, including portal-level values. Mostly used for things like emergency overrides',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'FlagPutRequest' })

export type FlagPutRequest = z.infer<typeof FlagPutRequestSchema>

export const FlagResponseSchema = z
  .object({
    appId: z.int32().meta({ description: 'The ID of the app', examples: [null] }),
    defaultState: z
      .enum(['ABSENT', 'OFF', 'ON'])
      .meta({
        description: "The flag state for any portal that doesn't have an override value",
        examples: [null],
      }),
    flagName: z.string().meta({ description: 'The name of the flag', examples: [null] }),
    overrideState: z
      .enum(['ABSENT', 'OFF', 'ON'])
      .meta({
        description:
          'An optional flag value that overrides all others for this flag name and app, including portal-level values',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'FlagResponse' })

export type FlagResponse = z.infer<typeof FlagResponseSchema>

export const FlagsForAppResponseSchema = z
  .object({
    flagsForApp: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the feature flags associated with the application. Each string corresponds to a specific feature flag name.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'FlagsForAppResponse' })

export type FlagsForAppResponse = z.infer<typeof FlagsForAppResponseSchema>

export const PortalFlagStateBatchDeleteRequestSchema = z
  .object({
    portalIds: z
      .array(z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'An array of integers representing the unique identifiers of the portals for which the feature flag states are to be deleted.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PortalFlagStateBatchDeleteRequest' })

export type PortalFlagStateBatchDeleteRequest = z.infer<
  typeof PortalFlagStateBatchDeleteRequestSchema
>

export const PortalFlagStateBatchPutRequestSchema = z
  .object({
    portalStates: z
      .array(BatchPortalEntrySchema)
      .meta({
        description:
          'An array of portal flag state entries to be updated. Each entry contains details about the portal ID and the desired flag state.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PortalFlagStateBatchPutRequest' })

export type PortalFlagStateBatchPutRequest = z.infer<typeof PortalFlagStateBatchPutRequestSchema>

export const PortalFlagStateResponseSchema = z
  .object({
    appId: z.int32().meta({ description: 'The ID of the app', examples: [null] }),
    flagName: z.string().meta({ description: 'The name of the flag', examples: [null] }),
    flagState: z
      .enum(['ABSENT', 'OFF', 'ON'])
      .meta({ description: 'The state of the flag for this portal', examples: [null] }),
    portalId: z.int32().meta({ description: 'The ID of the portal', examples: [null] }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PortalFlagStateResponse' })

export type PortalFlagStateResponse = z.infer<typeof PortalFlagStateResponseSchema>

export const PortalFlagStateBatchResponseSchema = z
  .object({
    portalFlagStates: z
      .array(PortalFlagStateResponseSchema)
      .meta({
        description:
          'An array of portal flag state responses, each representing the state of a feature flag for a specific portal.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PortalFlagStateBatchResponse' })

export type PortalFlagStateBatchResponse = z.infer<typeof PortalFlagStateBatchResponseSchema>

export const PortalFlagStatePutRequestSchema = z
  .object({
    flagState: z
      .enum(['ABSENT', 'OFF', 'ON'])
      .meta({
        description: 'The state that the given flag should be in for this portal',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PortalFlagStatePutRequest' })

export type PortalFlagStatePutRequest = z.infer<typeof PortalFlagStatePutRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {},
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
