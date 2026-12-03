import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getLicenseKey() {
  return ['license'] as const
}

export function getLicenseeKey() {
  return ['licensee'] as const
}

export function getLicensetemplateKey() {
  return ['licensetemplate'] as const
}

export function getPaymentmethodKey() {
  return ['paymentmethod'] as const
}

export function getProductKey() {
  return ['product'] as const
}

export function getProductmoduleKey() {
  return ['productmodule'] as const
}

export function getTokenKey() {
  return ['token'] as const
}

export function getTransactionKey() {
  return ['transaction'] as const
}

export function getUtilityKey() {
  return ['utility'] as const
}

export function getLicenseQueryKey() {
  return ['license', '/license'] as const
}

export function getLicenseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(options?: Parameters<typeof client.license.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicenseQueryKey>
  >({
    queryKey: getLicenseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLicense<
  TData = Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.license.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLicenseQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostLicenseMutationKey() {
  return ['license', '/license', 'POST'] as const
}

export function getPostLicenseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.license.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.license.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.license.post>[0]
      options?: Parameters<typeof client.license.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.license.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.license.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.license.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.license.post>[0]
          options?: Parameters<typeof client.license.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLicenseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLicenseLicenseNumberQueryKey(params: Parameters<typeof client.license>[0]) {
  return ['license', '/license/{licenseNumber}', params] as const
}

export function getLicenseLicenseNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.license>[0],
  options?: Parameters<ReturnType<typeof client.license>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicenseLicenseNumberQueryKey>
  >({
    queryKey: getLicenseLicenseNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .license(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLicenseLicenseNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.license>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseLicenseNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.license>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLicenseLicenseNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostLicenseLicenseNumberMutationKey() {
  return ['license', '/license/{licenseNumber}', 'POST'] as const
}

export function getPostLicenseLicenseNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.license>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.license>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.license>['post']>[0]
      options?: Parameters<ReturnType<typeof client.license>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicenseLicenseNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.license(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLicenseLicenseNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.license>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.license>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.license>['post']>[0]
          options?: Parameters<ReturnType<typeof client.license>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLicenseLicenseNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteLicenseLicenseNumberMutationKey() {
  return ['license', '/license/{licenseNumber}', 'DELETE'] as const
}

export function getDeleteLicenseLicenseNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.license>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.license>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.license>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.license>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLicenseLicenseNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.license(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLicenseLicenseNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.license>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.license>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.license>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.license>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLicenseLicenseNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLicenseeQueryKey() {
  return ['licensee', '/licensee'] as const
}

export function getLicenseeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.licensee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licensee.get>>['error'], null>,
>(options?: Parameters<typeof client.licensee.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.licensee.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicenseeQueryKey>
  >({
    queryKey: getLicenseeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.licensee.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLicensee<
  TData = Extract<Awaited<ReturnType<typeof client.licensee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licensee.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licensee.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licensee.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLicenseeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostLicenseeMutationKey() {
  return ['licensee', '/licensee', 'POST'] as const
}

export function getPostLicenseeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.licensee.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.licensee.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.licensee.post>[0]
      options?: Parameters<typeof client.licensee.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicenseeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licensee.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLicensee<
  TError = Exclude<Awaited<ReturnType<typeof client.licensee.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.licensee.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.licensee.post>[0]
          options?: Parameters<typeof client.licensee.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLicenseeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLicenseeLicenseeNumberQueryKey(params: Parameters<typeof client.licensee>[0]) {
  return ['licensee', '/licensee/{licenseeNumber}', params] as const
}

export function getLicenseeLicenseeNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.licensee>[0],
  options?: Parameters<ReturnType<typeof client.licensee>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLicenseeLicenseeNumberQueryKey>
  >({
    queryKey: getLicenseeLicenseeNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .licensee(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLicenseeLicenseeNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.licensee>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseeLicenseeNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.licensee>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLicenseeLicenseeNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostLicenseeLicenseeNumberMutationKey() {
  return ['licensee', '/licensee/{licenseeNumber}', 'POST'] as const
}

export function getPostLicenseeLicenseeNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licensee>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.licensee>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licensee>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.licensee>['post']>[0]
      options?: Parameters<ReturnType<typeof client.licensee>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicenseeLicenseeNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licensee(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLicenseeLicenseeNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licensee>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.licensee>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licensee>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.licensee>['post']>[0]
          options?: Parameters<ReturnType<typeof client.licensee>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLicenseeLicenseeNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteLicenseeLicenseeNumberMutationKey() {
  return ['licensee', '/licensee/{licenseeNumber}', 'DELETE'] as const
}

export function getDeleteLicenseeLicenseeNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.licensee>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licensee>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.licensee>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.licensee>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLicenseeLicenseeNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licensee(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLicenseeLicenseeNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.licensee>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licensee>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.licensee>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.licensee>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLicenseeLicenseeNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostLicenseeLicenseeNumberTransferMutationKey() {
  return ['licensee', '/licensee/{licenseeNumber}/transfer', 'POST'] as const
}

export function getPostLicenseeLicenseeNumberTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.licensee>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licensee>['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.licensee>['transfer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.licensee>['transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicenseeLicenseeNumberTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licensee(params).transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLicenseeLicenseeNumberTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.licensee>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licensee>['transfer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.licensee>['transfer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.licensee>['transfer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLicenseeLicenseeNumberTransferMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostLicenseeLicenseeNumberValidateMutationKey() {
  return ['licensee', '/licensee/{licenseeNumber}/validate', 'POST'] as const
}

export function getPostLicenseeLicenseeNumberValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.licensee>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licensee>['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.licensee>['validate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.licensee>['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicenseeLicenseeNumberValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licensee(params).validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLicenseeLicenseeNumberValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.licensee>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licensee>['validate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.licensee>['validate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.licensee>['validate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLicenseeLicenseeNumberValidateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLicensetemplateQueryKey() {
  return ['licensetemplate', '/licensetemplate'] as const
}

export function getLicensetemplateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.licensetemplate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licensetemplate.get>>['error'], null>,
>(options?: Parameters<typeof client.licensetemplate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.licensetemplate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLicensetemplateQueryKey>
  >({
    queryKey: getLicensetemplateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.licensetemplate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLicensetemplate<
  TData = Extract<Awaited<ReturnType<typeof client.licensetemplate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licensetemplate.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licensetemplate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensetemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licensetemplate.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLicensetemplateQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostLicensetemplateMutationKey() {
  return ['licensetemplate', '/licensetemplate', 'POST'] as const
}

export function getPostLicensetemplateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.licensetemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.licensetemplate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.licensetemplate.post>[0]
      options?: Parameters<typeof client.licensetemplate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicensetemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licensetemplate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLicensetemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.licensetemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.licensetemplate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.licensetemplate.post>[0]
          options?: Parameters<typeof client.licensetemplate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLicensetemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLicensetemplateLicenseTemplateNumberQueryKey(
  params: Parameters<typeof client.licensetemplate>[0],
) {
  return ['licensetemplate', '/licensetemplate/{licenseTemplateNumber}', params] as const
}

export function getLicensetemplateLicenseTemplateNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.licensetemplate>[0],
  options?: Parameters<ReturnType<typeof client.licensetemplate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLicensetemplateLicenseTemplateNumberQueryKey>
  >({
    queryKey: getLicensetemplateLicenseTemplateNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .licensetemplate(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLicensetemplateLicenseTemplateNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.licensetemplate>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLicensetemplateLicenseTemplateNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.licensetemplate>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLicensetemplateLicenseTemplateNumberQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostLicensetemplateLicenseTemplateNumberMutationKey() {
  return ['licensetemplate', '/licensetemplate/{licenseTemplateNumber}', 'POST'] as const
}

export function getPostLicensetemplateLicenseTemplateNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.licensetemplate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.licensetemplate>['post']>[0]
      options?: Parameters<ReturnType<typeof client.licensetemplate>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLicensetemplateLicenseTemplateNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licensetemplate(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLicensetemplateLicenseTemplateNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.licensetemplate>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.licensetemplate>['post']>[0]
          options?: Parameters<ReturnType<typeof client.licensetemplate>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLicensetemplateLicenseTemplateNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteLicensetemplateLicenseTemplateNumberMutationKey() {
  return ['licensetemplate', '/licensetemplate/{licenseTemplateNumber}', 'DELETE'] as const
}

export function getDeleteLicensetemplateLicenseTemplateNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.licensetemplate>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.licensetemplate>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.licensetemplate>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLicensetemplateLicenseTemplateNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licensetemplate(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLicensetemplateLicenseTemplateNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.licensetemplate>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.licensetemplate>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.licensetemplate>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLicensetemplateLicenseTemplateNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPaymentmethodQueryKey() {
  return ['paymentmethod', '/paymentmethod'] as const
}

export function getPaymentmethodQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.paymentmethod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.paymentmethod.get>>['error'], null>,
>(options?: Parameters<typeof client.paymentmethod.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.paymentmethod.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentmethodQueryKey>
  >({
    queryKey: getPaymentmethodQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.paymentmethod.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPaymentmethod<
  TData = Extract<Awaited<ReturnType<typeof client.paymentmethod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.paymentmethod.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.paymentmethod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentmethodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.paymentmethod.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPaymentmethodQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPaymentmethodPaymentMethodNumberQueryKey(
  params: Parameters<typeof client.paymentmethod>[0],
) {
  return ['paymentmethod', '/paymentmethod/{paymentMethodNumber}', params] as const
}

export function getPaymentmethodPaymentMethodNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentmethod>[0],
  options?: Parameters<ReturnType<typeof client.paymentmethod>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentmethodPaymentMethodNumberQueryKey>
  >({
    queryKey: getPaymentmethodPaymentMethodNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .paymentmethod(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPaymentmethodPaymentMethodNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.paymentmethod>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentmethodPaymentMethodNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentmethod>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPaymentmethodPaymentMethodNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostPaymentmethodPaymentMethodNumberMutationKey() {
  return ['paymentmethod', '/paymentmethod/{paymentMethodNumber}', 'POST'] as const
}

export function getPostPaymentmethodPaymentMethodNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.paymentmethod>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.paymentmethod>['post']>[0]
      options?: Parameters<ReturnType<typeof client.paymentmethod>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentmethodPaymentMethodNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentmethod(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPaymentmethodPaymentMethodNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.paymentmethod>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.paymentmethod>['post']>[0]
          options?: Parameters<ReturnType<typeof client.paymentmethod>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPaymentmethodPaymentMethodNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductQueryKey() {
  return ['product', '/product'] as const
}

export function getProductQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product.get>>['error'], null>,
>(options?: Parameters<typeof client.product.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductQueryKey>
  >({
    queryKey: getProductQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.product.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProduct<
  TData = Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.product.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductMutationKey() {
  return ['product', '/product', 'POST'] as const
}

export function getPostProductMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.product.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.product.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.product.post>[0]
      options?: Parameters<typeof client.product.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.product.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProduct<
  TError = Exclude<Awaited<ReturnType<typeof client.product.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.product.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.product.post>[0]
          options?: Parameters<typeof client.product.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductProductNumberQueryKey(params: Parameters<typeof client.product>[0]) {
  return ['product', '/product/{productNumber}', params] as const
}

export function getProductProductNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.product>[0],
  options?: Parameters<ReturnType<typeof client.product>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductProductNumberQueryKey>
  >({
    queryKey: getProductProductNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .product(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProductProductNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.product>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductProductNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.product>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductProductNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostProductProductNumberMutationKey() {
  return ['product', '/product/{productNumber}', 'POST'] as const
}

export function getPostProductProductNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.product>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.product>['post']>[0]
      options?: Parameters<ReturnType<typeof client.product>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductProductNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.product(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductProductNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.product>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.product>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.product>['post']>[0]
          options?: Parameters<ReturnType<typeof client.product>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductProductNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteProductProductNumberMutationKey() {
  return ['product', '/product/{productNumber}', 'DELETE'] as const
}

export function getDeleteProductProductNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.product>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.product>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.product>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductProductNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.product(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProductProductNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.product>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.product>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.product>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.product>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProductProductNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductmoduleQueryKey() {
  return ['productmodule', '/productmodule'] as const
}

export function getProductmoduleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.productmodule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.productmodule.get>>['error'], null>,
>(options?: Parameters<typeof client.productmodule.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.productmodule.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductmoduleQueryKey>
  >({
    queryKey: getProductmoduleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.productmodule.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductmodule<
  TData = Extract<Awaited<ReturnType<typeof client.productmodule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.productmodule.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.productmodule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductmoduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.productmodule.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductmoduleQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductmoduleMutationKey() {
  return ['productmodule', '/productmodule', 'POST'] as const
}

export function getPostProductmoduleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.productmodule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.productmodule.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.productmodule.post>[0]
      options?: Parameters<typeof client.productmodule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductmoduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.productmodule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductmodule<
  TError = Exclude<Awaited<ReturnType<typeof client.productmodule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.productmodule.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.productmodule.post>[0]
          options?: Parameters<typeof client.productmodule.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductmoduleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductmoduleProductModuleNumberQueryKey(
  params: Parameters<typeof client.productmodule>[0],
) {
  return ['productmodule', '/productmodule/{productModuleNumber}', params] as const
}

export function getProductmoduleProductModuleNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.productmodule>[0],
  options?: Parameters<ReturnType<typeof client.productmodule>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.productmodule>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductmoduleProductModuleNumberQueryKey>
  >({
    queryKey: getProductmoduleProductModuleNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .productmodule(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProductmoduleProductModuleNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.productmodule>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.productmodule>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductmoduleProductModuleNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.productmodule>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProductmoduleProductModuleNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostProductmoduleProductModuleNumberMutationKey() {
  return ['productmodule', '/productmodule/{productModuleNumber}', 'POST'] as const
}

export function getPostProductmoduleProductModuleNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.productmodule>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.productmodule>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.productmodule>['post']>[0]
      options?: Parameters<ReturnType<typeof client.productmodule>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductmoduleProductModuleNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.productmodule(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductmoduleProductModuleNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.productmodule>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.productmodule>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.productmodule>['post']>[0]
          options?: Parameters<ReturnType<typeof client.productmodule>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductmoduleProductModuleNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteProductmoduleProductModuleNumberMutationKey() {
  return ['productmodule', '/productmodule/{productModuleNumber}', 'DELETE'] as const
}

export function getDeleteProductmoduleProductModuleNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.productmodule>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.productmodule>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.productmodule>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.productmodule>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductmoduleProductModuleNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.productmodule(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProductmoduleProductModuleNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.productmodule>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.productmodule>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.productmodule>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.productmodule>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProductmoduleProductModuleNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTokenQueryKey() {
  return ['token', '/token'] as const
}

export function getTokenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.token.get>>['error'], null>,
>(options?: Parameters<typeof client.token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokenQueryKey>
  >({
    queryKey: getTokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectToken<
  TData = Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.token.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.token.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTokenQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostTokenMutationKey() {
  return ['token', '/token', 'POST'] as const
}

export function getPostTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.token.post>[0]
      options?: Parameters<typeof client.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.token.post>[0]
          options?: Parameters<typeof client.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTokenTokenNumberQueryKey(params: Parameters<typeof client.token>[0]) {
  return ['token', '/token/{tokenNumber}', params] as const
}

export function getTokenTokenNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.token>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.token>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.token>[0],
  options?: Parameters<ReturnType<typeof client.token>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.token>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTokenTokenNumberQueryKey>
  >({
    queryKey: getTokenTokenNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .token(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTokenTokenNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.token>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.token>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.token>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.token>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTokenTokenNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.token>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTokenTokenNumberQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteTokenTokenNumberMutationKey() {
  return ['token', '/token/{tokenNumber}', 'DELETE'] as const
}

export function getDeleteTokenTokenNumberMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.token>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.token>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.token>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.token>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.token>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTokenTokenNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.token(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteTokenTokenNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.token>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.token>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.token>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.token>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.token>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteTokenTokenNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTransactionQueryKey() {
  return ['transaction', '/transaction'] as const
}

export function getTransactionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.transaction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.get>>['error'], null>,
>(options?: Parameters<typeof client.transaction.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.transaction.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionQueryKey>
  >({
    queryKey: getTransactionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.transaction.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTransaction<
  TData = Extract<Awaited<ReturnType<typeof client.transaction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transaction.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transaction.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTransactionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostTransactionMutationKey() {
  return ['transaction', '/transaction', 'POST'] as const
}

export function getPostTransactionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.transaction.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.transaction.post>[0]
      options?: Parameters<typeof client.transaction.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transaction.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.transaction.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.transaction.post>[0]
          options?: Parameters<typeof client.transaction.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTransactionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTransactionTransactionNumberQueryKey(
  params: Parameters<typeof client.transaction>[0],
) {
  return ['transaction', '/transaction/{transactionNumber}', params] as const
}

export function getTransactionTransactionNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: Parameters<ReturnType<typeof client.transaction>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransactionTransactionNumberQueryKey>
  >({
    queryKey: getTransactionTransactionNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transaction(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTransactionTransactionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.transaction>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transaction>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionTransactionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transaction>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTransactionTransactionNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostTransactionTransactionNumberMutationKey() {
  return ['transaction', '/transaction/{transactionNumber}', 'POST'] as const
}

export function getPostTransactionTransactionNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transaction>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transaction>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.transaction>['post']>[0]
      options?: Parameters<ReturnType<typeof client.transaction>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransactionTransactionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transaction(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTransactionTransactionNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.transaction>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transaction>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.transaction>['post']>[0]
          options?: Parameters<ReturnType<typeof client.transaction>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTransactionTransactionNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUtilityLicenseTypesQueryKey() {
  return ['utility', '/utility/licenseTypes'] as const
}

export function getUtilityLicenseTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.licenseTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utility.licenseTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.utility.licenseTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.utility.licenseTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUtilityLicenseTypesQueryKey>
  >({
    queryKey: getUtilityLicenseTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.utility.licenseTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUtilityLicenseTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.licenseTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utility.licenseTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.utility.licenseTypes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilityLicenseTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utility.licenseTypes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUtilityLicenseTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUtilityLicensingModelsQueryKey() {
  return ['utility', '/utility/licensingModels'] as const
}

export function getUtilityLicensingModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.licensingModels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utility.licensingModels.get>>['error'], null>,
>(options?: Parameters<typeof client.utility.licensingModels.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.utility.licensingModels.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUtilityLicensingModelsQueryKey>
  >({
    queryKey: getUtilityLicensingModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.utility.licensingModels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUtilityLicensingModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.licensingModels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utility.licensingModels.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.utility.licensingModels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUtilityLicensingModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.utility.licensingModels.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUtilityLicensingModelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
