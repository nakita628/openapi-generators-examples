export const NetlifyAuthSecurityScheme = {
  type: 'oauth2',
  flows: { implicit: { authorizationUrl: 'https://app.netlify.com/authorize', scopes: {} } },
} as const
