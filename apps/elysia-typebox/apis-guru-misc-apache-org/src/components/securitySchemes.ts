export const BasicSecurityScheme = { scheme: 'basic', type: 'http' } as const

export const GoogleOpenIdSecurityScheme = {
  openIdConnectUrl: 'https://accounts.google.com/.well-known/openid-configuration',
  type: 'openIdConnect',
} as const

export const KerberosSecurityScheme = { scheme: 'negotiate', type: 'http' } as const
