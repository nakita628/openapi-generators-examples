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

export function getPostV1ApplicationDetailServiceGetApkDetailsMutationKey() {
  return ['v1', '/v1/applicationDetailService/getApkDetails', 'POST'] as const
}

export function getPostV1ApplicationDetailServiceGetApkDetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.applicationDetailService.getApkDetails.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.applicationDetailService.getApkDetails.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.applicationDetailService.getApkDetails.post>[0]
      options?: Parameters<typeof client.v1.applicationDetailService.getApkDetails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ApplicationDetailServiceGetApkDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.applicationDetailService.getApkDetails.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ApplicationDetailServiceGetApkDetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.applicationDetailService.getApkDetails.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.applicationDetailService.getApkDetails.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.applicationDetailService.getApkDetails.post>[0]
          options?: Parameters<typeof client.v1.applicationDetailService.getApkDetails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ApplicationDetailServiceGetApkDetailsMutationOptions<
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

export function getPostV1ProjectsProjectIdTestMatricesMutationKey() {
  return ['v1', '/v1/projects/{projectId}/testMatrices', 'POST'] as const
}

export function getPostV1ProjectsProjectIdTestMatricesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['testMatrices']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['testMatrices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdTestMatricesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(params).testMatrices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdTestMatrices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.projects>['testMatrices']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.projects>['testMatrices']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProjectsProjectIdTestMatricesMutationOptions<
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

export function getV1ProjectsProjectIdTestMatricesTestMatrixIdQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['testMatrices']>[0],
) {
  return ['v1', '/v1/projects/{projectId}/testMatrices/{testMatrixId}', params, params2] as const
}

export function getV1ProjectsProjectIdTestMatricesTestMatrixIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['testMatrices']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsProjectIdTestMatricesTestMatrixIdQueryKey>
  >({
    queryKey: getV1ProjectsProjectIdTestMatricesTestMatrixIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .testMatrices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProjectsProjectIdTestMatricesTestMatrixId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['testMatrices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProjectsProjectIdTestMatricesTestMatrixIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProjectsProjectIdTestMatricesTestMatrixIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProjectsProjectIdTestMatricesTestMatrixId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['testMatrices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProjectsProjectIdTestMatricesTestMatrixIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['testMatrices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProjectsProjectIdTestMatricesTestMatrixIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1TestEnvironmentCatalogEnvironmentTypeQueryKey(
  params: Parameters<typeof client.v1.testEnvironmentCatalog>[0],
  options?: Parameters<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/testEnvironmentCatalog/{environmentType}', params, keyArgs] as const
}

export function getV1TestEnvironmentCatalogEnvironmentTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.testEnvironmentCatalog>[0],
  options?: Parameters<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TestEnvironmentCatalogEnvironmentTypeQueryKey>
  >({
    queryKey: getV1TestEnvironmentCatalogEnvironmentTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .testEnvironmentCatalog(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TestEnvironmentCatalogEnvironmentType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.testEnvironmentCatalog>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TestEnvironmentCatalogEnvironmentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TestEnvironmentCatalogEnvironmentTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TestEnvironmentCatalogEnvironmentType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.testEnvironmentCatalog>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TestEnvironmentCatalogEnvironmentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.testEnvironmentCatalog>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TestEnvironmentCatalogEnvironmentTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
