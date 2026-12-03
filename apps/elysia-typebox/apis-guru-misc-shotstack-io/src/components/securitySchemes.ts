export const DeveloperKeySecurityScheme = {
  description:
    'Set the **x-api-key** header with your provided key for the correct environment (v1 or stage). Include the header in all calls to the API that are secured with a key.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
} as const
