export const DefaultSecurityScheme = {
  flows: {
    implicit: { authorizationUrl: 'https://gateway.api.cloud.wso2.com/authorize', scopes: {} },
  },
  type: 'oauth2',
} as const
