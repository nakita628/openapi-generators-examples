export const AuthHeaderSecurityScheme = {
  type: 'apiKey',
  description:
    'Authentication with `Authorization` header and `DeepL-Auth-Key` authentication scheme. Example: `DeepL-Auth-Key <api-key>`\n',
  name: 'Authorization',
  in: 'header',
  'x-default': 'DeepL-Auth-Key ',
} as const
