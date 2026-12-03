import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function useLicense<
  TData = Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLicenseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLicense<
  TData = Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.license.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.license.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.license.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLicenseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.license.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicenseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLicenseLicenseNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.license>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLicenseLicenseNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLicenseLicenseNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.license>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.license>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLicenseLicenseNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostLicenseLicenseNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.license>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicenseLicenseNumberMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteLicenseLicenseNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.license>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.license>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLicenseLicenseNumberMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLicensee<
  TData = Extract<Awaited<ReturnType<typeof client.licensee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licensee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licensee.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licensee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLicenseeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLicensee<
  TData = Extract<Awaited<ReturnType<typeof client.licensee.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licensee.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licensee.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicenseeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licensee.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLicenseeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostLicensee<
  TError = Exclude<Awaited<ReturnType<typeof client.licensee.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicenseeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLicenseeLicenseeNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.licensee>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLicenseeLicenseeNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLicenseeLicenseeNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licensee>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.licensee>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLicenseeLicenseeNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostLicenseeLicenseeNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licensee>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.licensee>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicenseeLicenseeNumberMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteLicenseeLicenseeNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.licensee>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLicenseeLicenseeNumberMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLicenseeLicenseeNumberTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.licensee>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicenseeLicenseeNumberTransferMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostLicenseeLicenseeNumberValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensee>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.licensee>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicenseeLicenseeNumberValidateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLicensetemplate<
  TData = Extract<Awaited<ReturnType<typeof client.licensetemplate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licensetemplate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licensetemplate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensetemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licensetemplate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLicensetemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLicensetemplate<
  TData = Extract<Awaited<ReturnType<typeof client.licensetemplate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.licensetemplate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.licensetemplate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLicensetemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.licensetemplate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLicensetemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostLicensetemplate<
  TError = Exclude<Awaited<ReturnType<typeof client.licensetemplate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicensetemplateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useLicensetemplateLicenseTemplateNumber<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLicensetemplateLicenseTemplateNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLicensetemplateLicenseTemplateNumber<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLicensetemplateLicenseTemplateNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostLicensetemplateLicenseTemplateNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.licensetemplate>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLicensetemplateLicenseTemplateNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteLicensetemplateLicenseTemplateNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licensetemplate>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.licensetemplate>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLicensetemplateLicenseTemplateNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePaymentmethod<
  TData = Extract<Awaited<ReturnType<typeof client.paymentmethod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.paymentmethod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.paymentmethod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentmethodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.paymentmethod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentmethodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentmethod<
  TData = Extract<Awaited<ReturnType<typeof client.paymentmethod.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.paymentmethod.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.paymentmethod.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentmethodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.paymentmethod.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentmethodQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePaymentmethodPaymentMethodNumber<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPaymentmethodPaymentMethodNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePaymentmethodPaymentMethodNumber<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPaymentmethodPaymentMethodNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostPaymentmethodPaymentMethodNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentmethod>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.paymentmethod>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentmethodPaymentMethodNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useProduct<
  TData = Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.product.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProduct<
  TData = Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.product.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.product.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.product.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostProduct<
  TError = Exclude<Awaited<ReturnType<typeof client.product.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProductMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useProductProductNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.product>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProductProductNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProductProductNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.product>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProductProductNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostProductProductNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.product>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProductProductNumberMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteProductProductNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.product>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.product>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProductProductNumberMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useProductmodule<
  TData = Extract<Awaited<ReturnType<typeof client.productmodule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.productmodule.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.productmodule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductmoduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.productmodule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductmoduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductmodule<
  TData = Extract<Awaited<ReturnType<typeof client.productmodule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.productmodule.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.productmodule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductmoduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.productmodule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductmoduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostProductmodule<
  TError = Exclude<Awaited<ReturnType<typeof client.productmodule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProductmoduleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useProductmoduleProductModuleNumber<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProductmoduleProductModuleNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProductmoduleProductModuleNumber<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProductmoduleProductModuleNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostProductmoduleProductModuleNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.productmodule>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProductmoduleProductModuleNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteProductmoduleProductModuleNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productmodule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.productmodule>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProductmoduleProductModuleNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useToken<
  TData = Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseToken<
  TData = Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTokenTokenNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.token>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.token>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.token>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTokenTokenNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTokenTokenNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.token>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.token>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.token>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTokenTokenNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useDeleteTokenTokenNumber<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.token>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.token>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTokenTokenNumberMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTransaction<
  TData = Extract<Awaited<ReturnType<typeof client.transaction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transaction.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transaction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransactionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransaction<
  TData = Extract<Awaited<ReturnType<typeof client.transaction.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.transaction.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTransactionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transaction.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransactionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostTransaction<
  TError = Exclude<Awaited<ReturnType<typeof client.transaction.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useTransactionTransactionNumber<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTransactionTransactionNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTransactionTransactionNumber<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTransactionTransactionNumberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostTransactionTransactionNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transaction>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transaction>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTransactionTransactionNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useUtilityLicenseTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.licenseTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utility.licenseTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUtilityLicenseTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUtilityLicenseTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.licenseTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utility.licenseTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUtilityLicenseTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUtilityLicensingModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.licensingModels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utility.licensingModels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUtilityLicensingModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUtilityLicensingModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.utility.licensingModels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.utility.licensingModels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUtilityLicensingModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
