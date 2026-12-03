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

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AccountAadhaarGenerateOTPMutationKey() {
  return ['v1', '/v1/account/aadhaar/generateOTP', 'POST'] as const
}

export function getPostV1AccountAadhaarGenerateOTPMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.aadhaar.generateOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.aadhaar.generateOTP.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[0]
      options: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountAadhaarGenerateOTPMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account.aadhaar.generateOTP.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountAadhaarGenerateOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.aadhaar.generateOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.aadhaar.generateOTP.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[0]
          options: Parameters<typeof client.v1.account.aadhaar.generateOTP.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AccountAadhaarGenerateOTPMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AccountAadhaarVerifyOTPMutationKey() {
  return ['v1', '/v1/account/aadhaar/verifyOTP', 'POST'] as const
}

export function getPostV1AccountAadhaarVerifyOTPMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.aadhaar.verifyOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.aadhaar.verifyOTP.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[0]
      options: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountAadhaarVerifyOTPMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account.aadhaar.verifyOTP.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountAadhaarVerifyOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.aadhaar.verifyOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.aadhaar.verifyOTP.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[0]
          options: Parameters<typeof client.v1.account.aadhaar.verifyOTP.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AccountAadhaarVerifyOTPMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountBenefitsQueryKey() {
  return ['v1', '/v1/account/benefits'] as const
}

export function getV1AccountBenefitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.benefits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.benefits.get>>['error'], null>,
>(options: Parameters<typeof client.v1.account.benefits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.benefits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountBenefitsQueryKey>
  >({
    queryKey: getV1AccountBenefitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.account.benefits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountBenefits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.benefits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.benefits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.benefits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountBenefitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.benefits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1AccountBenefitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AccountBenefits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.benefits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.benefits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.benefits.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountBenefitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.benefits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1AccountBenefitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AccountChangePasswdByAadhaarMutationKey() {
  return ['v1', '/v1/account/change/passwd/byAadhaar', 'POST'] as const
}

export function getPostV1AccountChangePasswdByAadhaarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.byAadhaar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.byAadhaar.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[0]
      options: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountChangePasswdByAadhaarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account.change.passwd.byAadhaar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountChangePasswdByAadhaar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.byAadhaar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.change.passwd.byAadhaar.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[0]
          options: Parameters<typeof client.v1.account.change.passwd.byAadhaar.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AccountChangePasswdByAadhaarMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AccountChangePasswdByMobileMutationKey() {
  return ['v1', '/v1/account/change/passwd/byMobile', 'POST'] as const
}

export function getPostV1AccountChangePasswdByMobileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.byMobile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.byMobile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[0]
      options: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountChangePasswdByMobileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account.change.passwd.byMobile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountChangePasswdByMobile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.byMobile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.change.passwd.byMobile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[0]
          options: Parameters<typeof client.v1.account.change.passwd.byMobile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AccountChangePasswdByMobileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountChangePasswdGenerateAadhaarOTPQueryKey() {
  return ['v1', '/v1/account/change/passwd/generateAadhaarOTP'] as const
}

export function getV1AccountChangePasswdGenerateAadhaarOTPQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountChangePasswdGenerateAadhaarOTPQueryKey>
  >({
    queryKey: getV1AccountChangePasswdGenerateAadhaarOTPQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.account.change.passwd.generateAadhaarOTP.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountChangePasswdGenerateAadhaarOTP<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountChangePasswdGenerateAadhaarOTPQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AccountChangePasswdGenerateAadhaarOTPQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AccountChangePasswdGenerateAadhaarOTP<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountChangePasswdGenerateAadhaarOTPQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.change.passwd.generateAadhaarOTP.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AccountChangePasswdGenerateAadhaarOTPQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AccountChangePasswdGenerateMobileOTPQueryKey() {
  return ['v1', '/v1/account/change/passwd/generateMobileOTP'] as const
}

export function getV1AccountChangePasswdGenerateMobileOTPQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.account.change.passwd.generateMobileOTP.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountChangePasswdGenerateMobileOTPQueryKey>
  >({
    queryKey: getV1AccountChangePasswdGenerateMobileOTPQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.account.change.passwd.generateMobileOTP.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountChangePasswdGenerateMobileOTP<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountChangePasswdGenerateMobileOTPQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.change.passwd.generateMobileOTP.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AccountChangePasswdGenerateMobileOTPQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AccountChangePasswdGenerateMobileOTP<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.change.passwd.generateMobileOTP.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountChangePasswdGenerateMobileOTPQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.change.passwd.generateMobileOTP.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AccountChangePasswdGenerateMobileOTPQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AccountChangePasswordMutationKey() {
  return ['v1', '/v1/account/change/password', 'POST'] as const
}

export function getPostV1AccountChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.account.change.password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.account.change.password.post>[0]
      options: Parameters<typeof client.v1.account.change.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account.change.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountChangePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.account.change.password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.change.password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.account.change.password.post>[0]
          options: Parameters<typeof client.v1.account.change.password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AccountChangePasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountGetCardQueryKey() {
  return ['v1', '/v1/account/getCard'] as const
}

export function getV1AccountGetCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getCard.get>>['error'], null>,
>(options: Parameters<typeof client.v1.account.getCard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.getCard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountGetCardQueryKey>
  >({
    queryKey: getV1AccountGetCardQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.account.getCard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountGetCard<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getCard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.account.getCard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountGetCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.getCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1AccountGetCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AccountGetCard<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getCard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.account.getCard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountGetCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.getCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1AccountGetCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AccountGetPngCardQueryKey() {
  return ['v1', '/v1/account/getPngCard'] as const
}

export function getV1AccountGetPngCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>['error'], null>,
>(options: Parameters<typeof client.v1.account.getPngCard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountGetPngCardQueryKey>
  >({
    queryKey: getV1AccountGetPngCardQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.account.getPngCard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountGetPngCard<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountGetPngCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.getPngCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1AccountGetPngCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AccountGetPngCard<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.getPngCard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountGetPngCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.getPngCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1AccountGetPngCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AccountGetSvgCardQueryKey() {
  return ['v1', '/v1/account/getSvgCard'] as const
}

export function getV1AccountGetSvgCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>['error'], null>,
>(options: Parameters<typeof client.v1.account.getSvgCard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountGetSvgCardQueryKey>
  >({
    queryKey: getV1AccountGetSvgCardQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.account.getSvgCard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountGetSvgCard<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountGetSvgCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.getSvgCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1AccountGetSvgCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AccountGetSvgCard<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.getSvgCard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountGetSvgCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.getSvgCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1AccountGetSvgCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AccountProfileQueryKey() {
  return ['v1', '/v1/account/profile'] as const
}

export function getV1AccountProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.get>>['error'], null>,
>(options: Parameters<typeof client.v1.account.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountProfileQueryKey>
  >({
    queryKey: getV1AccountProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.account.profile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.account.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1AccountProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AccountProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.account.profile.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1AccountProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AccountProfileMutationKey() {
  return ['v1', '/v1/account/profile', 'POST'] as const
}

export function getPostV1AccountProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.profile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.account.profile.post>[0]
      options: Parameters<typeof client.v1.account.profile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account.profile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.profile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.account.profile.post>[0]
          options: Parameters<typeof client.v1.account.profile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AccountProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AccountProfileMutationKey() {
  return ['v1', '/v1/account/profile', 'DELETE'] as const
}

export function getDeleteV1AccountProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.profile.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.account.profile.delete>[0]
      options: Parameters<typeof client.v1.account.profile.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account.profile.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AccountProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.profile.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.account.profile.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.account.profile.delete>[0]
          options: Parameters<typeof client.v1.account.profile.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AccountProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AccountQrCodeQueryKey() {
  return ['v1', '/v1/account/qrCode'] as const
}

export function getV1AccountQrCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.qrCode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>['error'], null>,
>(options: Parameters<typeof client.v1.account.qrCode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountQrCodeQueryKey>
  >({
    queryKey: getV1AccountQrCodeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.account.qrCode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AccountQrCode<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.qrCode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountQrCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.qrCode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1AccountQrCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AccountQrCode<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.account.qrCode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.account.qrCode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountQrCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.account.qrCode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1AccountQrCodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AccountTokenMutationKey() {
  return ['v1', '/v1/account/token', 'POST'] as const
}

export function getPostV1AccountTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.account.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.account.token.post>[0]
      options?: Parameters<typeof client.v1.account.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.account.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AccountToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.account.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.account.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.account.token.post>[0]
          options?: Parameters<typeof client.v1.account.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AccountTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthAuthPasswordMutationKey() {
  return ['v1', '/v1/auth/authPassword', 'POST'] as const
}

export function getPostV1AuthAuthPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.authPassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.auth.authPassword.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.authPassword.post>[0]
      options?: Parameters<typeof client.v1.auth.authPassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthAuthPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.authPassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthAuthPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.authPassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.authPassword.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.authPassword.post>[0]
          options?: Parameters<typeof client.v1.auth.authPassword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthAuthPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthAuthWithMobileMutationKey() {
  return ['v1', '/v1/auth/authWithMobile', 'POST'] as const
}

export function getPostV1AuthAuthWithMobileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.authWithMobile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.authWithMobile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.authWithMobile.post>[0]
      options?: Parameters<typeof client.v1.auth.authWithMobile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthAuthWithMobileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.authWithMobile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthAuthWithMobile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.authWithMobile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.authWithMobile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.authWithMobile.post>[0]
          options?: Parameters<typeof client.v1.auth.authWithMobile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthAuthWithMobileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthAuthWithMobileTokenMutationKey() {
  return ['v1', '/v1/auth/authWithMobileToken', 'POST'] as const
}

export function getPostV1AuthAuthWithMobileTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.authWithMobileToken.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.authWithMobileToken.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.authWithMobileToken.post>[0]
      options?: Parameters<typeof client.v1.auth.authWithMobileToken.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthAuthWithMobileTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.authWithMobileToken.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthAuthWithMobileToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.authWithMobileToken.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.authWithMobileToken.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.authWithMobileToken.post>[0]
          options?: Parameters<typeof client.v1.auth.authWithMobileToken.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthAuthWithMobileTokenMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AuthCertQueryKey() {
  return ['v1', '/v1/auth/cert'] as const
}

export function getV1AuthCertQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.cert.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.auth.cert.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AuthCertQueryKey>
  >({
    queryKey: getV1AuthCertQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.auth.cert.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AuthCert<
  TData = Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.cert.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AuthCertQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.auth.cert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AuthCertQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AuthCert<
  TData = Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.cert.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.auth.cert.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AuthCertQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.auth.cert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AuthCertQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AuthConfirmWithAadhaarBioMutationKey() {
  return ['v1', '/v1/auth/confirmWithAadhaarBio', 'POST'] as const
}

export function getPostV1AuthConfirmWithAadhaarBioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarBio.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarBio.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthConfirmWithAadhaarBioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.confirmWithAadhaarBio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthConfirmWithAadhaarBio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarBio.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarBio.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[0]
          options?: Parameters<typeof client.v1.auth.confirmWithAadhaarBio.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthConfirmWithAadhaarBioMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthConfirmWithAadhaarOtpMutationKey() {
  return ['v1', '/v1/auth/confirmWithAadhaarOtp', 'POST'] as const
}

export function getPostV1AuthConfirmWithAadhaarOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthConfirmWithAadhaarOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.confirmWithAadhaarOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthConfirmWithAadhaarOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.confirmWithAadhaarOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[0]
          options?: Parameters<typeof client.v1.auth.confirmWithAadhaarOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthConfirmWithAadhaarOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthConfirmWithDemographicsMutationKey() {
  return ['v1', '/v1/auth/confirmWithDemographics', 'POST'] as const
}

export function getPostV1AuthConfirmWithDemographicsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithDemographics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithDemographics.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthConfirmWithDemographicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.confirmWithDemographics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthConfirmWithDemographics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithDemographics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.confirmWithDemographics.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[0]
          options?: Parameters<typeof client.v1.auth.confirmWithDemographics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthConfirmWithDemographicsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthConfirmWithMobileOTPMutationKey() {
  return ['v1', '/v1/auth/confirmWithMobileOTP', 'POST'] as const
}

export function getPostV1AuthConfirmWithMobileOTPMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithMobileOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithMobileOTP.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthConfirmWithMobileOTPMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.confirmWithMobileOTP.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthConfirmWithMobileOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithMobileOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.confirmWithMobileOTP.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[0]
          options?: Parameters<typeof client.v1.auth.confirmWithMobileOTP.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthConfirmWithMobileOTPMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthConfirmWithPasswordMutationKey() {
  return ['v1', '/v1/auth/confirmWithPassword', 'POST'] as const
}

export function getPostV1AuthConfirmWithPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithPassword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.auth.confirmWithPassword.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.confirmWithPassword.post>[0]
      options?: Parameters<typeof client.v1.auth.confirmWithPassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthConfirmWithPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.confirmWithPassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthConfirmWithPassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.auth.confirmWithPassword.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.confirmWithPassword.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.confirmWithPassword.post>[0]
          options?: Parameters<typeof client.v1.auth.confirmWithPassword.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthConfirmWithPasswordMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthInitMutationKey() {
  return ['v1', '/v1/auth/init', 'POST'] as const
}

export function getPostV1AuthInitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.init.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.auth.init.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.init.post>[0]
      options?: Parameters<typeof client.v1.auth.init.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.init.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthInit<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.init.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.auth.init.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.init.post>[0]
          options?: Parameters<typeof client.v1.auth.init.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthInitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthResendAuthOTPMutationKey() {
  return ['v1', '/v1/auth/resendAuthOTP', 'POST'] as const
}

export function getPostV1AuthResendAuthOTPMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.resendAuthOTP.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.auth.resendAuthOTP.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.resendAuthOTP.post>[0]
      options?: Parameters<typeof client.v1.auth.resendAuthOTP.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthResendAuthOTPMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.resendAuthOTP.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthResendAuthOTP<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.resendAuthOTP.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.auth.resendAuthOTP.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.auth.resendAuthOTP.post>[0]
          options?: Parameters<typeof client.v1.auth.resendAuthOTP.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthResendAuthOTPMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ForgotHealthIdAadhaarMutationKey() {
  return ['v1', '/v1/forgot/healthId/aadhaar', 'POST'] as const
}

export function getPostV1ForgotHealthIdAadhaarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[0]
      options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ForgotHealthIdAadhaarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.forgot.healthId.aadhaar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ForgotHealthIdAadhaar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[0]
          options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ForgotHealthIdAadhaarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ForgotHealthIdAadhaarGenerateOtpMutationKey() {
  return ['v1', '/v1/forgot/healthId/aadhaar/generateOtp', 'POST'] as const
}

export function getPostV1ForgotHealthIdAadhaarGenerateOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ForgotHealthIdAadhaarGenerateOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.forgot.healthId.aadhaar.generateOtp.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ForgotHealthIdAadhaarGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[0]
          options?: Parameters<typeof client.v1.forgot.healthId.aadhaar.generateOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ForgotHealthIdAadhaarGenerateOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ForgotHealthIdMobileMutationKey() {
  return ['v1', '/v1/forgot/healthId/mobile', 'POST'] as const
}

export function getPostV1ForgotHealthIdMobileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.forgot.healthId.mobile.post>[0]
      options?: Parameters<typeof client.v1.forgot.healthId.mobile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ForgotHealthIdMobileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.forgot.healthId.mobile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ForgotHealthIdMobile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.forgot.healthId.mobile.post>[0]
          options?: Parameters<typeof client.v1.forgot.healthId.mobile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ForgotHealthIdMobileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ForgotHealthIdMobileGenerateOtpMutationKey() {
  return ['v1', '/v1/forgot/healthId/mobile/generateOtp', 'POST'] as const
}

export function getPostV1ForgotHealthIdMobileGenerateOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ForgotHealthIdMobileGenerateOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.forgot.healthId.mobile.generateOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ForgotHealthIdMobileGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.forgot.healthId.mobile.generateOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[0]
          options?: Parameters<typeof client.v1.forgot.healthId.mobile.generateOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ForgotHealthIdMobileGenerateOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1HaLgdDistrictsQueryKey(
  options: Parameters<typeof client.v1.ha.lgd.districts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ha/lgd/districts', keyArgs] as const
}

export function getV1HaLgdDistrictsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>['error'], null>,
>(options: Parameters<typeof client.v1.ha.lgd.districts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1HaLgdDistrictsQueryKey>
  >({
    queryKey: getV1HaLgdDistrictsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ha.lgd.districts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1HaLgdDistricts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1HaLgdDistrictsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.ha.lgd.districts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1HaLgdDistrictsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1HaLgdDistricts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.ha.lgd.districts.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1HaLgdDistrictsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.ha.lgd.districts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1HaLgdDistrictsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1HaLgdStatesQueryKey() {
  return ['v1', '/v1/ha/lgd/states'] as const
}

export function getV1HaLgdStatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.ha.lgd.states.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1HaLgdStatesQueryKey>
  >({
    queryKey: getV1HaLgdStatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ha.lgd.states.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1HaLgdStates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1HaLgdStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ha.lgd.states.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1HaLgdStatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1HaLgdStates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ha.lgd.states.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1HaLgdStatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ha.lgd.states.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1HaLgdStatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1HaTagsQueryKey() {
  return ['v1', '/v1/ha/tags'] as const
}

export function getV1HaTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.get>>['error'], null>,
>(options: Parameters<typeof client.v1.ha.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1HaTagsQueryKey>
  >({
    queryKey: getV1HaTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ha.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1HaTags<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1HaTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.ha.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1HaTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1HaTags<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ha.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1HaTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.ha.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1HaTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1HaTagsMutationKey() {
  return ['v1', '/v1/ha/tags', 'POST'] as const
}

export function getPostV1HaTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ha.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ha.tags.post>[0]
      options?: Parameters<typeof client.v1.ha.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HaTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ha.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HaTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ha.tags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ha.tags.post>[0]
          options?: Parameters<typeof client.v1.ha.tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HaTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1HaTagsMutationKey() {
  return ['v1', '/v1/ha/tags', 'DELETE'] as const
}

export function getDeleteV1HaTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ha.tags.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ha.tags.delete>[0]
      options?: Parameters<typeof client.v1.ha.tags.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1HaTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ha.tags.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1HaTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ha.tags.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ha.tags.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.ha.tags.delete>[0]
          options?: Parameters<typeof client.v1.ha.tags.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1HaTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HealthFacilityAuthenticateMutationKey() {
  return ['v1', '/v1/health/facility/authenticate', 'POST'] as const
}

export function getPostV1HealthFacilityAuthenticateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.authenticate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.authenticate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.health.facility.authenticate.post>[0]
      options?: Parameters<typeof client.v1.health.facility.authenticate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HealthFacilityAuthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.health.facility.authenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HealthFacilityAuthenticate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.authenticate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.health.facility.authenticate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.health.facility.authenticate.post>[0]
          options?: Parameters<typeof client.v1.health.facility.authenticate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HealthFacilityAuthenticateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HealthFacilityChangePasswordMutationKey() {
  return ['v1', '/v1/health/facility/change/password', 'POST'] as const
}

export function getPostV1HealthFacilityChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.change.password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.change.password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.health.facility.change.password.post>[0]
      options?: Parameters<typeof client.v1.health.facility.change.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HealthFacilityChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.health.facility.change.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HealthFacilityChangePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.change.password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.health.facility.change.password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.health.facility.change.password.post>[0]
          options?: Parameters<typeof client.v1.health.facility.change.password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HealthFacilityChangePasswordMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HealthFacilityCreateHealthIdWithPreVerifiedMutationKey() {
  return ['v1', '/v1/health/facility/createHealthIdWithPreVerified', 'POST'] as const
}

export function getPostV1HealthFacilityCreateHealthIdWithPreVerifiedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>[0]
      options?: Parameters<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HealthFacilityCreateHealthIdWithPreVerifiedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.health.facility.createHealthIdWithPreVerified.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HealthFacilityCreateHealthIdWithPreVerified<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.health.facility.createHealthIdWithPreVerified.post>[0]
          options?: Parameters<
            typeof client.v1.health.facility.createHealthIdWithPreVerified.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HealthFacilityCreateHealthIdWithPreVerifiedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HealthFacilityGeneratePasswordMutationKey() {
  return ['v1', '/v1/health/facility/generate/password', 'POST'] as const
}

export function getPostV1HealthFacilityGeneratePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.generate.password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.generate.password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.health.facility.generate.password.post>[0]
      options?: Parameters<typeof client.v1.health.facility.generate.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HealthFacilityGeneratePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.health.facility.generate.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HealthFacilityGeneratePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.generate.password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.health.facility.generate.password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.health.facility.generate.password.post>[0]
          options?: Parameters<typeof client.v1.health.facility.generate.password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HealthFacilityGeneratePasswordMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HealthFacilityGenerateOtpMutationKey() {
  return ['v1', '/v1/health/facility/generateOtp', 'POST'] as const
}

export function getPostV1HealthFacilityGenerateOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.health.facility.generateOtp.post>[0]
      options: Parameters<typeof client.v1.health.facility.generateOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HealthFacilityGenerateOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.health.facility.generateOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HealthFacilityGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.health.facility.generateOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.health.facility.generateOtp.post>[0]
          options: Parameters<typeof client.v1.health.facility.generateOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HealthFacilityGenerateOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1HealthFacilityGetSvgCardQueryKey() {
  return ['v1', '/v1/health/facility/getSvgCard'] as const
}

export function getV1HealthFacilityGetSvgCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.health.facility.getSvgCard.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1HealthFacilityGetSvgCardQueryKey>
  >({
    queryKey: getV1HealthFacilityGetSvgCardQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.health.facility.getSvgCard.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1HealthFacilityGetSvgCard<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1HealthFacilityGetSvgCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.health.facility.getSvgCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1HealthFacilityGetSvgCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1HealthFacilityGetSvgCard<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.health.facility.getSvgCard.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1HealthFacilityGetSvgCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.health.facility.getSvgCard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1HealthFacilityGetSvgCardQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1HealthFacilityResetPasswordMutationKey() {
  return ['v1', '/v1/health/facility/reset/password', 'POST'] as const
}

export function getPostV1HealthFacilityResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.reset.password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.health.facility.reset.password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.health.facility.reset.password.post>[0]
      options?: Parameters<typeof client.v1.health.facility.reset.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HealthFacilityResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.health.facility.reset.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HealthFacilityResetPassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.health.facility.reset.password.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.health.facility.reset.password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.health.facility.reset.password.post>[0]
          options?: Parameters<typeof client.v1.health.facility.reset.password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HealthFacilityResetPasswordMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitAadhaarGenerateOtpMutationKey() {
  return ['v1', '/v1/hid/benefit/aadhaar/generateOtp', 'POST'] as const
}

export function getPostV1HidBenefitAadhaarGenerateOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitAadhaarGenerateOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.aadhaar.generateOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitAadhaarGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.aadhaar.generateOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitAadhaarGenerateOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitAadhaarVerifyAadharOtpMutationKey() {
  return ['v1', '/v1/hid/benefit/aadhaar/verifyAadharOtp', 'POST'] as const
}

export function getPostV1HidBenefitAadhaarVerifyAadharOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitAadhaarVerifyAadharOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.aadhaar.verifyAadharOtp.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitAadhaarVerifyAadharOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyAadharOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitAadhaarVerifyAadharOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitAadhaarVerifyBioMutationKey() {
  return ['v1', '/v1/hid/benefit/aadhaar/verifyBio', 'POST'] as const
}

export function getPostV1HidBenefitAadhaarVerifyBioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitAadhaarVerifyBioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.aadhaar.verifyBio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitAadhaarVerifyBio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.aadhaar.verifyBio.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitAadhaarVerifyBioMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitCreateHealthIdDemoAuthMutationKey() {
  return ['v1', '/v1/hid/benefit/createHealthId/demo/auth', 'POST'] as const
}

export function getPostV1HidBenefitCreateHealthIdDemoAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitCreateHealthIdDemoAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.createHealthId.demo.auth.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitCreateHealthIdDemoAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.createHealthId.demo.auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitCreateHealthIdDemoAuthMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitDelinkMutationKey() {
  return ['v1', '/v1/hid/benefit/delink', 'POST'] as const
}

export function getPostV1HidBenefitDelinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hid.benefit.delink.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.hid.benefit.delink.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.delink.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.delink.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitDelinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.delink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitDelink<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hid.benefit.delink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.delink.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.delink.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.delink.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitDelinkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitLinkMutationKey() {
  return ['v1', '/v1/hid/benefit/link', 'POST'] as const
}

export function getPostV1HidBenefitLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hid.benefit.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.hid.benefit.link.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.link.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.link.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitLink<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hid.benefit.link.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.link.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.link.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.link.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitLinkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitMobileCreateHealthIdMutationKey() {
  return ['v1', '/v1/hid/benefit/mobile/createHealthId', 'POST'] as const
}

export function getPostV1HidBenefitMobileCreateHealthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.createHealthId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.createHealthId.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitMobileCreateHealthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.mobile.createHealthId.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitMobileCreateHealthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.createHealthId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.createHealthId.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.mobile.createHealthId.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitMobileCreateHealthIdMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitMobileGenerateOtpMutationKey() {
  return ['v1', '/v1/hid/benefit/mobile/generateOtp', 'POST'] as const
}

export function getPostV1HidBenefitMobileGenerateOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitMobileGenerateOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.mobile.generateOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitMobileGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.mobile.generateOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.mobile.generateOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitMobileGenerateOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitNotifyBenefitMutationKey() {
  return ['v1', '/v1/hid/benefit/notify/benefit', 'POST'] as const
}

export function getPostV1HidBenefitNotifyBenefitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.notify.benefit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.notify.benefit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitNotifyBenefitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.notify.benefit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitNotifyBenefit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.notify.benefit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.notify.benefit.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.notify.benefit.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitNotifyBenefitMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitSearchAadhaarMutationKey() {
  return ['v1', '/v1/hid/benefit/search/aadhaar', 'POST'] as const
}

export function getPostV1HidBenefitSearchAadhaarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.search.aadhaar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.search.aadhaar.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitSearchAadhaarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.search.aadhaar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitSearchAadhaar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.search.aadhaar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.search.aadhaar.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.search.aadhaar.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitSearchAadhaarMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitSearchHealthIdNumberMutationKey() {
  return ['v1', '/v1/hid/benefit/search/healthIdNumber', 'POST'] as const
}

export function getPostV1HidBenefitSearchHealthIdNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.search.healthIdNumber.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.search.healthIdNumber.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitSearchHealthIdNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.search.healthIdNumber.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitSearchHealthIdNumber<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.search.healthIdNumber.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.search.healthIdNumber.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.search.healthIdNumber.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitSearchHealthIdNumberMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitUpdateMobileMutationKey() {
  return ['v1', '/v1/hid/benefit/update/mobile', 'POST'] as const
}

export function getPostV1HidBenefitUpdateMobileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.mobile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.update.mobile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitUpdateMobileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.update.mobile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitUpdateMobile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.mobile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.update.mobile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.update.mobile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitUpdateMobileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitUpdateProfileMutationKey() {
  return ['v1', '/v1/hid/benefit/update/profile', 'POST'] as const
}

export function getPostV1HidBenefitUpdateProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.profile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.update.profile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.update.profile.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.update.profile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitUpdateProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.update.profile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitUpdateProfile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.profile.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.update.profile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.update.profile.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.update.profile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitUpdateProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1HidBenefitUpdateStatusMutationKey() {
  return ['v1', '/v1/hid/benefit/update/status', 'POST'] as const
}

export function getPostV1HidBenefitUpdateStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.hid.benefit.update.status.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.hid.benefit.update.status.post>[0]
      options?: Parameters<typeof client.v1.hid.benefit.update.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HidBenefitUpdateStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.hid.benefit.update.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1HidBenefitUpdateStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.hid.benefit.update.status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.hid.benefit.update.status.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.hid.benefit.update.status.post>[0]
          options?: Parameters<typeof client.v1.hid.benefit.update.status.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1HidBenefitUpdateStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpMutationKey() {
  return ['v1', '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp', 'POST'] as const
}

export function getPostV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>[0]
      options?: Parameters<
        typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarCreateHealthIdWithAadhaarOtp<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post
          >[0]
          options?: Parameters<
            typeof client.v1.registration.aadhaar.createHealthIdWithAadhaarOtp.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarCreateHealthIdWithPreVerifiedMutationKey() {
  return ['v1', '/v1/registration/aadhaar/createHealthIdWithPreVerified', 'POST'] as const
}

export function getPostV1RegistrationAadhaarCreateHealthIdWithPreVerifiedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>[0]
      options?: Parameters<
        typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarCreateHealthIdWithPreVerifiedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.v1.registration.aadhaar.createHealthIdWithPreVerified.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarCreateHealthIdWithPreVerified<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post
          >[0]
          options?: Parameters<
            typeof client.v1.registration.aadhaar.createHealthIdWithPreVerified.post
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarCreateHealthIdWithPreVerifiedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarGenerateMobileOTPMutationKey() {
  return ['v1', '/v1/registration/aadhaar/generateMobileOTP', 'POST'] as const
}

export function getPostV1RegistrationAadhaarGenerateMobileOTPMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateMobileOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateMobileOTP.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarGenerateMobileOTPMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.aadhaar.generateMobileOTP.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarGenerateMobileOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateMobileOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateMobileOTP.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[0]
          options?: Parameters<typeof client.v1.registration.aadhaar.generateMobileOTP.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarGenerateMobileOTPMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarGenerateOtpMutationKey() {
  return ['v1', '/v1/registration/aadhaar/generateOtp', 'POST'] as const
}

export function getPostV1RegistrationAadhaarGenerateOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarGenerateOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.aadhaar.generateOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.aadhaar.generateOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[0]
          options?: Parameters<typeof client.v1.registration.aadhaar.generateOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarGenerateOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarResendAadhaarOtpMutationKey() {
  return ['v1', '/v1/registration/aadhaar/resendAadhaarOtp', 'POST'] as const
}

export function getPostV1RegistrationAadhaarResendAadhaarOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarResendAadhaarOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.aadhaar.resendAadhaarOtp.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarResendAadhaarOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[0]
          options?: Parameters<typeof client.v1.registration.aadhaar.resendAadhaarOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarResendAadhaarOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarSearchAadharMutationKey() {
  return ['v1', '/v1/registration/aadhaar/search/aadhar', 'POST'] as const
}

export function getPostV1RegistrationAadhaarSearchAadharMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.search.aadhar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.search.aadhar.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarSearchAadharMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.aadhaar.search.aadhar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarSearchAadhar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.search.aadhar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.aadhaar.search.aadhar.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[0]
          options?: Parameters<typeof client.v1.registration.aadhaar.search.aadhar.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarSearchAadharMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarVerifyBioMutationKey() {
  return ['v1', '/v1/registration/aadhaar/verifyBio', 'POST'] as const
}

export function getPostV1RegistrationAadhaarVerifyBioMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyBio.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyBio.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarVerifyBioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.aadhaar.verifyBio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarVerifyBio<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyBio.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyBio.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[0]
          options?: Parameters<typeof client.v1.registration.aadhaar.verifyBio.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarVerifyBioMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarVerifyMobileOTPMutationKey() {
  return ['v1', '/v1/registration/aadhaar/verifyMobileOTP', 'POST'] as const
}

export function getPostV1RegistrationAadhaarVerifyMobileOTPMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarVerifyMobileOTPMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.aadhaar.verifyMobileOTP.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarVerifyMobileOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[0]
          options?: Parameters<typeof client.v1.registration.aadhaar.verifyMobileOTP.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarVerifyMobileOTPMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationAadhaarVerifyOTPMutationKey() {
  return ['v1', '/v1/registration/aadhaar/verifyOTP', 'POST'] as const
}

export function getPostV1RegistrationAadhaarVerifyOTPMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyOTP.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[0]
      options?: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationAadhaarVerifyOTPMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.aadhaar.verifyOTP.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationAadhaarVerifyOTP<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyOTP.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.aadhaar.verifyOTP.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[0]
          options?: Parameters<typeof client.v1.registration.aadhaar.verifyOTP.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationAadhaarVerifyOTPMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationMobileCreateHealthIdMutationKey() {
  return ['v1', '/v1/registration/mobile/createHealthId', 'POST'] as const
}

export function getPostV1RegistrationMobileCreateHealthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.createHealthId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.mobile.createHealthId.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[0]
      options?: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationMobileCreateHealthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.mobile.createHealthId.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationMobileCreateHealthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.createHealthId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.mobile.createHealthId.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[0]
          options?: Parameters<typeof client.v1.registration.mobile.createHealthId.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationMobileCreateHealthIdMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationMobileGenerateOtpMutationKey() {
  return ['v1', '/v1/registration/mobile/generateOtp', 'POST'] as const
}

export function getPostV1RegistrationMobileGenerateOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.mobile.generateOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationMobileGenerateOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.mobile.generateOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationMobileGenerateOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.generateOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.mobile.generateOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[0]
          options?: Parameters<typeof client.v1.registration.mobile.generateOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationMobileGenerateOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationMobileResendOtpMutationKey() {
  return ['v1', '/v1/registration/mobile/resendOtp', 'POST'] as const
}

export function getPostV1RegistrationMobileResendOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.resendOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.mobile.resendOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationMobileResendOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.mobile.resendOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationMobileResendOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.resendOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.mobile.resendOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[0]
          options?: Parameters<typeof client.v1.registration.mobile.resendOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationMobileResendOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationMobileVerifyOtpMutationKey() {
  return ['v1', '/v1/registration/mobile/verifyOtp', 'POST'] as const
}

export function getPostV1RegistrationMobileVerifyOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.verifyOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.registration.mobile.verifyOtp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[0]
      options?: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationMobileVerifyOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registration.mobile.verifyOtp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistrationMobileVerifyOtp<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.registration.mobile.verifyOtp.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.registration.mobile.verifyOtp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[0]
          options?: Parameters<typeof client.v1.registration.mobile.verifyOtp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationMobileVerifyOtpMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SearchExistsByHealthIdMutationKey() {
  return ['v1', '/v1/search/existsByHealthId', 'POST'] as const
}

export function getPostV1SearchExistsByHealthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.search.existsByHealthId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.search.existsByHealthId.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.search.existsByHealthId.post>[0]
      options?: Parameters<typeof client.v1.search.existsByHealthId.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SearchExistsByHealthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.search.existsByHealthId.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SearchExistsByHealthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.search.existsByHealthId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.search.existsByHealthId.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.search.existsByHealthId.post>[0]
          options?: Parameters<typeof client.v1.search.existsByHealthId.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SearchExistsByHealthIdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SearchSearchByHealthIdMutationKey() {
  return ['v1', '/v1/search/searchByHealthId', 'POST'] as const
}

export function getPostV1SearchSearchByHealthIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.search.searchByHealthId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.search.searchByHealthId.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.search.searchByHealthId.post>[0]
      options?: Parameters<typeof client.v1.search.searchByHealthId.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SearchSearchByHealthIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.search.searchByHealthId.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SearchSearchByHealthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.search.searchByHealthId.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.search.searchByHealthId.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.search.searchByHealthId.post>[0]
          options?: Parameters<typeof client.v1.search.searchByHealthId.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SearchSearchByHealthIdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SearchSearchByMobileMutationKey() {
  return ['v1', '/v1/search/searchByMobile', 'POST'] as const
}

export function getPostV1SearchSearchByMobileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.search.searchByMobile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.search.searchByMobile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.search.searchByMobile.post>[0]
      options?: Parameters<typeof client.v1.search.searchByMobile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SearchSearchByMobileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.search.searchByMobile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SearchSearchByMobile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.search.searchByMobile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.search.searchByMobile.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.search.searchByMobile.post>[0]
          options?: Parameters<typeof client.v1.search.searchByMobile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1SearchSearchByMobileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
