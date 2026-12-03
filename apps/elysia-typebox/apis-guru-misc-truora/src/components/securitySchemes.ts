export const ApiKeySecurityScheme = {
  description:
    'To authenticate a request, the `Truora-API-Key` header must be provided along with the user API key.\n\nAn API key is a unique [**JWT**](https://en.wikipedia.org/wiki/JSON_Web_Token) linked to a user account.\n',
  in: 'header',
  name: 'Truora-API-Key',
  type: 'apiKey',
} as const
