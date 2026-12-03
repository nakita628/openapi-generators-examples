export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'A valid authorization token must be passed in the \'Authorization\' header,\ne.g. "Basic ${token_string}"\n',
}
export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'A valid authorization token must be passed in the \'Authorization\' header, e.g. "Bearer ${token_string}"',
}
export const PassportAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  'x-in': 'body',
  bearerFormat: 'JWT',
  description:
    'A valid GA4GH Passport must be passed in the body of an HTTP POST request as a tokens[] array.',
}
