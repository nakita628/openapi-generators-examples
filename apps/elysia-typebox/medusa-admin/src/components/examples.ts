export const NotAllowedErrorExample = {
  summary: 'Not Allowed Error',
  value: { message: 'Discount must be set to dynamic', type: 'not_allowed' },
} as const

export const InvalidDataErrorExample = {
  summary: 'Invalid Data Error',
  value: { message: 'first_name must be a string', type: 'invalid_data' },
} as const

export const MultipleErrorsExample = {
  summary: 'Multiple Errors',
  value: {
    message: 'Provided request body contains errors. Please check the data and retry the request',
    errors: [
      { message: 'first_name must be a string', type: 'invalid_data' },
      { message: 'Discount must be set to dynamic', type: 'not_allowed' },
    ],
  },
} as const

export const DatabaseErrorExample = {
  summary: 'Database Error',
  value: {
    code: 'api_error',
    message: 'An error occured while hashing password',
    type: 'database_error',
  },
} as const

export const UnexpectedStateErrorExample = {
  summary: 'Unexpected State Error',
  value: { message: 'cart.total must be defined', type: 'unexpected_state' },
} as const

export const InvalidArgumentErrorExample = {
  summary: 'Invalid Argument Error',
  value: { message: 'cart.total must be defined', type: 'unexpected_state' },
} as const

export const DefaultErrorExample = {
  summary: 'Default Error',
  value: { code: 'unknown_error', message: 'An unknown error occurred.', type: 'unknown_error' },
} as const
