import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getGreengrassKey() {
  return ['greengrass'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGreengrassServiceroleQueryKey() {
  return ['greengrass', '/greengrass/servicerole'] as const
}

export function getGreengrassServiceroleQueryOptions(
  options?: Parameters<typeof client.greengrass.servicerole.get>[0],
) {
  return {
    queryKey: getGreengrassServiceroleQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.servicerole.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassServicerole<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.servicerole.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassServiceroleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.servicerole.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassServiceroleQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.servicerole.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassServiceroleMutationKey() {
  return ['greengrass', '/greengrass/servicerole', 'PUT'] as const
}

export function getPutGreengrassServiceroleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.servicerole.put>[0]
      options?: Parameters<typeof client.greengrass.servicerole.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassServiceroleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.servicerole.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.servicerole.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.servicerole.put>[0]
            options?: Parameters<typeof client.greengrass.servicerole.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGreengrassServiceroleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGreengrassServiceroleMutationKey() {
  return ['greengrass', '/greengrass/servicerole', 'DELETE'] as const
}

export function getDeleteGreengrassServiceroleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
      options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassServiceroleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.servicerole.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassServicerole<
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.servicerole.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.greengrass.servicerole.delete>[0]
            options?: Parameters<typeof client.greengrass.servicerole.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGreengrassServiceroleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesMutationKey() {
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/associateClientDevices',
    'POST',
  ] as const
}

export function getPostGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2
        .coreDevices(toValue(params))
        .associateClientDevices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.greengrass.v2.coreDevices
                >['associateClientDevices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.v2.coreDevices>['associateClientDevices']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesMutationOptions<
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

export function getPostGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesMutationKey() {
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/disassociateClientDevices',
    'POST',
  ] as const
}

export function getPostGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2
        .coreDevices(toValue(params))
        .disassociateClientDevices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['disassociateClientDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.greengrass.v2.coreDevices
                >['disassociateClientDevices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.greengrass.v2.coreDevices
              >['disassociateClientDevices']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.greengrass.v2.coreDevices
              >['disassociateClientDevices']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesMutationOptions<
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

export function getPostGreengrassV2DeploymentsDeploymentIdCancelMutationKey() {
  return ['greengrass', '/greengrass/v2/deployments/{deploymentId}/cancel', 'POST'] as const
}

export function getPostGreengrassV2DeploymentsDeploymentIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.deployments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassV2DeploymentsDeploymentIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2
        .deployments(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassV2DeploymentsDeploymentIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.v2.deployments>['cancel']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGreengrassV2DeploymentsDeploymentIdCancelMutationOptions<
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

export function getPostGreengrassV2CreateComponentVersionMutationKey() {
  return ['greengrass', '/greengrass/v2/createComponentVersion', 'POST'] as const
}

export function getPostGreengrassV2CreateComponentVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.createComponentVersion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.createComponentVersion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[0]
      options?: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassV2CreateComponentVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2.createComponentVersion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassV2CreateComponentVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.createComponentVersion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.createComponentVersion.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[0]
            options?: Parameters<typeof client.greengrass.v2.createComponentVersion.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGreengrassV2CreateComponentVersionMutationOptions<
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

export function getGreengrassV2DeploymentsQueryKey(
  options?: Parameters<typeof client.greengrass.v2.deployments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/deployments', keyArgs] as const
}

export function getGreengrassV2DeploymentsQueryOptions(
  options?: Parameters<typeof client.greengrass.v2.deployments.get>[0],
) {
  return {
    queryKey: getGreengrassV2DeploymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2Deployments<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.deployments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2DeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.v2.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassV2DeploymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2.deployments.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGreengrassV2DeploymentsMutationKey() {
  return ['greengrass', '/greengrass/v2/deployments', 'POST'] as const
}

export function getPostGreengrassV2DeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.deployments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.deployments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.v2.deployments.post>[0]
      options?: Parameters<typeof client.greengrass.v2.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassV2DeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassV2Deployments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.deployments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.deployments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.v2.deployments.post>[0]
            options?: Parameters<typeof client.greengrass.v2.deployments.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGreengrassV2DeploymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGreengrassV2ComponentsArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/components/{arn}', toValue(params), keyArgs] as const
}

export function getGreengrassV2ComponentsArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassV2ComponentsArnQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .components(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2ComponentsArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2ComponentsArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassV2ComponentsArnQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .components(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGreengrassV2ComponentsArnMutationKey() {
  return ['greengrass', '/greengrass/v2/components/{arn}', 'DELETE'] as const
}

export function getDeleteGreengrassV2ComponentsArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassV2ComponentsArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2
        .components(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassV2ComponentsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGreengrassV2ComponentsArnMutationOptions<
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

export function getGreengrassV2CoreDevicesCoreDeviceThingNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
) {
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}',
    toValue(params),
  ] as const
}

export function getGreengrassV2CoreDevicesCoreDeviceThingNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassV2CoreDevicesCoreDeviceThingNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .coreDevices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2CoreDevicesCoreDeviceThingName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2CoreDevicesCoreDeviceThingNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassV2CoreDevicesCoreDeviceThingNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGreengrassV2CoreDevicesCoreDeviceThingNameMutationKey() {
  return ['greengrass', '/greengrass/v2/coreDevices/{coreDeviceThingName}', 'DELETE'] as const
}

export function getDeleteGreengrassV2CoreDevicesCoreDeviceThingNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassV2CoreDevicesCoreDeviceThingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2
        .coreDevices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassV2CoreDevicesCoreDeviceThingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.v2.coreDevices>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGreengrassV2CoreDevicesCoreDeviceThingNameMutationOptions<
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

export function getGreengrassV2DeploymentsDeploymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.deployments>[0]>,
) {
  return ['greengrass', '/greengrass/v2/deployments/{deploymentId}', toValue(params)] as const
}

export function getGreengrassV2DeploymentsDeploymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassV2DeploymentsDeploymentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .deployments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2DeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2DeploymentsDeploymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassV2DeploymentsDeploymentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .deployments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteGreengrassV2DeploymentsDeploymentIdMutationKey() {
  return ['greengrass', '/greengrass/v2/deployments/{deploymentId}', 'DELETE'] as const
}

export function getDeleteGreengrassV2DeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.deployments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGreengrassV2DeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2
        .deployments(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGreengrassV2DeploymentsDeploymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.deployments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.greengrass.v2.deployments>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGreengrassV2DeploymentsDeploymentIdMutationOptions<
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

export function getGreengrassV2ComponentsArnMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
) {
  return ['greengrass', '/greengrass/v2/components/{arn}/metadata', toValue(params)] as const
}

export function getGreengrassV2ComponentsArnMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassV2ComponentsArnMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .components(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2ComponentsArnMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2ComponentsArnMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassV2ComponentsArnMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .components(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassV2ComponentsArnArtifactsArtifactNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.v2.components>['artifacts']>[0]
  >,
) {
  return [
    'greengrass',
    '/greengrass/v2/components/{arn}/artifacts/{artifactName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGreengrassV2ComponentsArnArtifactsArtifactNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.v2.components>['artifacts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassV2ComponentsArnArtifactsArtifactNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .components(toValue(params))
        .artifacts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2ComponentsArnArtifactsArtifactName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.greengrass.v2.components>['artifacts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2ComponentsArnArtifactsArtifactNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['artifacts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassV2ComponentsArnArtifactsArtifactNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .components(toValue(params))
          .artifacts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassThingsThingNameConnectivityInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
) {
  return ['greengrass', '/greengrass/things/{thingName}/connectivityInfo', toValue(params)] as const
}

export function getGreengrassThingsThingNameConnectivityInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassThingsThingNameConnectivityInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass
        .things(toValue(params))
        .connectivityInfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassThingsThingNameConnectivityInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassThingsThingNameConnectivityInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassThingsThingNameConnectivityInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass
          .things(toValue(params))
          .connectivityInfo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGreengrassThingsThingNameConnectivityInfoMutationKey() {
  return ['greengrass', '/greengrass/things/{thingName}/connectivityInfo', 'PUT'] as const
}

export function getPutGreengrassThingsThingNameConnectivityInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGreengrassThingsThingNameConnectivityInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass
        .things(toValue(params))
        .connectivityInfo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGreengrassThingsThingNameConnectivityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.things>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.greengrass.things>['connectivityInfo']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGreengrassThingsThingNameConnectivityInfoMutationOptions<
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

export function getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/associatedClientDevices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .coreDevices(toValue(params))
        .associatedClientDevices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevices<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.greengrass.v2.coreDevices
                >['associatedClientDevices']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.greengrass.v2.coreDevices
                >['associatedClientDevices']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['associatedClientDevices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(toValue(params))
          .associatedClientDevices.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassV2ComponentsArnVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/v2/components/{arn}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassV2ComponentsArnVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getGreengrassV2ComponentsArnVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .components(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2ComponentsArnVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.components>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2ComponentsArnVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.greengrass.v2.components>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGreengrassV2ComponentsArnVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .components(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassV2ComponentsQueryKey(
  options?: Parameters<typeof client.greengrass.v2.components.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/components', keyArgs] as const
}

export function getGreengrassV2ComponentsQueryOptions(
  options?: Parameters<typeof client.greengrass.v2.components.get>[0],
) {
  return {
    queryKey: getGreengrassV2ComponentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2.components.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2Components<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.v2.components.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.components.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.components.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.components.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2ComponentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.v2.components.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassV2ComponentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2.components.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassV2CoreDevicesQueryKey(
  options?: Parameters<typeof client.greengrass.v2.coreDevices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['greengrass', '/greengrass/v2/coreDevices', keyArgs] as const
}

export function getGreengrassV2CoreDevicesQueryOptions(
  options?: Parameters<typeof client.greengrass.v2.coreDevices.get>[0],
) {
  return {
    queryKey: getGreengrassV2CoreDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2.coreDevices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2CoreDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.coreDevices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGreengrassV2CoreDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.greengrass.v2.coreDevices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGreengrassV2CoreDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2.coreDevices.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/effectiveDeployments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .coreDevices(toValue(params))
        .effectiveDeployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeployments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['effectiveDeployments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(toValue(params))
          .effectiveDeployments.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'greengrass',
    '/greengrass/v2/coreDevices/{coreDeviceThingName}/installedComponents',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.greengrass.v2
        .coreDevices(toValue(params))
        .installedComponents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.greengrass.v2.coreDevices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.greengrass.v2.coreDevices>['installedComponents']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.greengrass.v2
          .coreDevices(toValue(params))
          .installedComponents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGreengrassV2ResolveComponentCandidatesMutationKey() {
  return ['greengrass', '/greengrass/v2/resolveComponentCandidates', 'POST'] as const
}

export function getPostGreengrassV2ResolveComponentCandidatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.resolveComponentCandidates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.greengrass.v2.resolveComponentCandidates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[0]
      options?: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGreengrassV2ResolveComponentCandidatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.greengrass.v2.resolveComponentCandidates.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostGreengrassV2ResolveComponentCandidates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.greengrass.v2.resolveComponentCandidates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.greengrass.v2.resolveComponentCandidates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[0]
            options?: Parameters<typeof client.greengrass.v2.resolveComponentCandidates.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGreengrassV2ResolveComponentCandidatesMutationOptions<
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
