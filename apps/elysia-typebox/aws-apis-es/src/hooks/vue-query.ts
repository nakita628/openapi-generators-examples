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

export function get_20150101Key() {
  return ['2015-01-01'] as const
}

export function getPut20150101EsCcsInboundConnectionConnectionIdAcceptMutationKey() {
  return [
    '2015-01-01',
    '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}/accept',
    'PUT',
  ] as const
}

export function getPut20150101EsCcsInboundConnectionConnectionIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['accept']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
          >['accept']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['accept']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['accept']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150101EsCcsInboundConnectionConnectionIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.ccs
        .inboundConnection(toValue(params))
        .accept.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150101EsCcsInboundConnectionConnectionIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['accept']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
                >['accept']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
              >['accept']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
              >['accept']['put']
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
  const mutationDefaults = getPut20150101EsCcsInboundConnectionConnectionIdAcceptMutationOptions<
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

export function getPost20150101TagsMutationKey() {
  return ['2015-01-01', '/2015-01-01/tags', 'POST'] as const
}

export function getPost20150101TagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['tags']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101Tags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['tags']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['tags']['post']>[1]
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
  const mutationDefaults = getPost20150101TagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20150101PackagesAssociatePackageIDDomainNameMutationKey() {
  return ['2015-01-01', '/2015-01-01/packages/associate/{PackageID}/{DomainName}', 'POST'] as const
}

export function getPost20150101PackagesAssociatePackageIDDomainNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']['associate']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101PackagesAssociatePackageIDDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].packages
        .associate(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101PackagesAssociatePackageIDDomainName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']['associate']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2015-01-01']['packages']['associate']>
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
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
  const mutationDefaults = getPost20150101PackagesAssociatePackageIDDomainNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20150101EsDomainDomainNameAuthorizeVpcEndpointAccessMutationKey() {
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/authorizeVpcEndpointAccess',
    'POST',
  ] as const
}

export function getPost20150101EsDomainDomainNameAuthorizeVpcEndpointAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2015-01-01']['es']['domain']
        >['authorizeVpcEndpointAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2015-01-01']['es']['domain']
          >['authorizeVpcEndpointAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client)['2015-01-01']['es']['domain']
        >['authorizeVpcEndpointAccess']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client)['2015-01-01']['es']['domain']
        >['authorizeVpcEndpointAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsDomainDomainNameAuthorizeVpcEndpointAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .authorizeVpcEndpointAccess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsDomainDomainNameAuthorizeVpcEndpointAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2015-01-01']['es']['domain']
        >['authorizeVpcEndpointAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2015-01-01']['es']['domain']
                >['authorizeVpcEndpointAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['2015-01-01']['es']['domain']
              >['authorizeVpcEndpointAccess']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2015-01-01']['es']['domain']
              >['authorizeVpcEndpointAccess']['post']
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
    getPost20150101EsDomainDomainNameAuthorizeVpcEndpointAccessMutationOptions<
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

export function getPost20150101EsServiceSoftwareUpdateCancelMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/serviceSoftwareUpdate/cancel', 'POST'] as const
}

export function getPost20150101EsServiceSoftwareUpdateCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsServiceSoftwareUpdateCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.serviceSoftwareUpdate.cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsServiceSoftwareUpdateCancel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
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
  const mutationDefaults = getPost20150101EsServiceSoftwareUpdateCancelMutationOptions<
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

export function getPost20150101EsDomainMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/domain', 'POST'] as const
}

export function getPost20150101EsDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.domain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[1]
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
  const mutationDefaults = getPost20150101EsDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20150101EsCcsOutboundConnectionMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/outboundConnection', 'POST'] as const
}

export function getPost20150101EsCcsOutboundConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsCcsOutboundConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.ccs.outboundConnection.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsCcsOutboundConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']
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
  const mutationDefaults = getPost20150101EsCcsOutboundConnectionMutationOptions<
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

export function getPost20150101PackagesMutationKey() {
  return ['2015-01-01', '/2015-01-01/packages', 'POST'] as const
}

export function getPost20150101PackagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['packages']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['packages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101PackagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].packages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101Packages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['packages']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['packages']['post']>[1]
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
  const mutationDefaults = getPost20150101PackagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20150101EsVpcEndpointsQueryKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints', keyArgs] as const
}

export function get20150101EsVpcEndpointsQueryOptions(
  options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>[0],
) {
  return {
    queryKey: get20150101EsVpcEndpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es.vpcEndpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsVpcEndpoints<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsVpcEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150101EsVpcEndpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es.vpcEndpoints.get({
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

export function getPost20150101EsVpcEndpointsMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints', 'POST'] as const
}

export function getPost20150101EsVpcEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsVpcEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.vpcEndpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsVpcEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[1]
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
  const mutationDefaults = getPost20150101EsVpcEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20150101EsDomainDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
) {
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}', toValue(params)] as const
}

export function get20150101EsDomainDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20150101EsDomainDomainNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsDomainDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsDomainDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150101EsDomainDomainNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20150101EsDomainDomainNameMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}', 'DELETE'] as const
}

export function getDelete20150101EsDomainDomainNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150101EsDomainDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150101EsDomainDomainName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']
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
  const mutationDefaults = getDelete20150101EsDomainDomainNameMutationOptions<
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

export function getDelete20150101EsRoleMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/role', 'DELETE'] as const
}

export function getDelete20150101EsRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['role']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['role']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150101EsRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.role.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150101EsRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['role']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['role']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[1]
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
  const mutationDefaults = getDelete20150101EsRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20150101EsCcsInboundConnectionConnectionIdMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}', 'DELETE'] as const
}

export function getDelete20150101EsCcsInboundConnectionConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150101EsCcsInboundConnectionConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.ccs
        .inboundConnection(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150101EsCcsInboundConnectionConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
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
  const mutationDefaults = getDelete20150101EsCcsInboundConnectionConnectionIdMutationOptions<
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

export function getDelete20150101EsCcsOutboundConnectionConnectionIdMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/outboundConnection/{ConnectionId}', 'DELETE'] as const
}

export function getDelete20150101EsCcsOutboundConnectionConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150101EsCcsOutboundConnectionConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.ccs
        .outboundConnection(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150101EsCcsOutboundConnectionConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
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
  const mutationDefaults = getDelete20150101EsCcsOutboundConnectionConnectionIdMutationOptions<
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

export function getDelete20150101PackagesPackageIDMutationKey() {
  return ['2015-01-01', '/2015-01-01/packages/{PackageID}', 'DELETE'] as const
}

export function getDelete20150101PackagesPackageIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150101PackagesPackageIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01']
        .packages(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150101PackagesPackageID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[1]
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
  const mutationDefaults = getDelete20150101PackagesPackageIDMutationOptions<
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

export function getDelete20150101EsVpcEndpointsVpcEndpointIdMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints/{VpcEndpointId}', 'DELETE'] as const
}

export function getDelete20150101EsVpcEndpointsVpcEndpointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150101EsVpcEndpointsVpcEndpointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es
        .vpcEndpoints(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150101EsVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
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
  const mutationDefaults = getDelete20150101EsVpcEndpointsVpcEndpointIdMutationOptions<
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

export function get20150101EsDomainDomainNameAutoTunesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/autoTunes',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101EsDomainDomainNameAutoTunesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150101EsDomainDomainNameAutoTunesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .autoTunes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsDomainDomainNameAutoTunes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsDomainDomainNameAutoTunesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20150101EsDomainDomainNameAutoTunesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(toValue(params))
          .autoTunes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101EsDomainDomainNameProgressQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/progress',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101EsDomainDomainNameProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150101EsDomainDomainNameProgressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsDomainDomainNameProgress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsDomainDomainNameProgressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20150101EsDomainDomainNameProgressQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(toValue(params))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101EsDomainDomainNameConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
) {
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}/config', toValue(params)] as const
}

export function get20150101EsDomainDomainNameConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150101EsDomainDomainNameConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsDomainDomainNameConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsDomainDomainNameConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150101EsDomainDomainNameConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20150101EsDomainDomainNameConfigMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}/config', 'POST'] as const
}

export function getPost20150101EsDomainDomainNameConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsDomainDomainNameConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsDomainDomainNameConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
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
  const mutationDefaults = getPost20150101EsDomainDomainNameConfigMutationOptions<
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

export function getPost20150101EsDomainInfoMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/domain-info', 'POST'] as const
}

export function getPost20150101EsDomainInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain-info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain-info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsDomainInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es['domain-info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsDomainInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain-info']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain-info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[1]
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
  const mutationDefaults = getPost20150101EsDomainInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/instanceTypeLimits/{ElasticsearchVersion}/{InstanceType}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .instanceTypeLimits(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsInstanceTypeLimitsElasticsearchVersionInstanceType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>
                >['get']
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
                  ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .instanceTypeLimits(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20150101EsCcsInboundConnectionSearchMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/inboundConnection/search', 'POST'] as const
}

export function getPost20150101EsCcsInboundConnectionSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsCcsInboundConnectionSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.ccs.inboundConnection.search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsCcsInboundConnectionSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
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
  const mutationDefaults = getPost20150101EsCcsInboundConnectionSearchMutationOptions<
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

export function getPost20150101EsCcsOutboundConnectionSearchMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/outboundConnection/search', 'POST'] as const
}

export function getPost20150101EsCcsOutboundConnectionSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsCcsOutboundConnectionSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.ccs.outboundConnection.search.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsCcsOutboundConnectionSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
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
  const mutationDefaults = getPost20150101EsCcsOutboundConnectionSearchMutationOptions<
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

export function getPost20150101PackagesDescribeMutationKey() {
  return ['2015-01-01', '/2015-01-01/packages/describe', 'POST'] as const
}

export function getPost20150101PackagesDescribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['describe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['describe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101PackagesDescribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].packages.describe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101PackagesDescribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['describe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['describe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[1]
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
  const mutationDefaults = getPost20150101PackagesDescribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20150101EsReservedInstanceOfferingsQueryKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/reservedInstanceOfferings', keyArgs] as const
}

export function get20150101EsReservedInstanceOfferingsQueryOptions(
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>[0],
) {
  return {
    queryKey: get20150101EsReservedInstanceOfferingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es.reservedInstanceOfferings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsReservedInstanceOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsReservedInstanceOfferingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150101EsReservedInstanceOfferingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es.reservedInstanceOfferings.get({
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

export function get20150101EsReservedInstancesQueryKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/reservedInstances', keyArgs] as const
}

export function get20150101EsReservedInstancesQueryOptions(
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>[0],
) {
  return {
    queryKey: get20150101EsReservedInstancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es.reservedInstances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsReservedInstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsReservedInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150101EsReservedInstancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es.reservedInstances.get({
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

export function getPost20150101EsVpcEndpointsDescribeMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints/describe', 'POST'] as const
}

export function getPost20150101EsVpcEndpointsDescribeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsVpcEndpointsDescribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.vpcEndpoints.describe.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsVpcEndpointsDescribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']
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
  const mutationDefaults = getPost20150101EsVpcEndpointsDescribeMutationOptions<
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

export function getPost20150101PackagesDissociatePackageIDDomainNameMutationKey() {
  return ['2015-01-01', '/2015-01-01/packages/dissociate/{PackageID}/{DomainName}', 'POST'] as const
}

export function getPost20150101PackagesDissociatePackageIDDomainNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']['dissociate']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101PackagesDissociatePackageIDDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].packages
        .dissociate(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101PackagesDissociatePackageIDDomainName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']['dissociate']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>
              >['post']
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
  const mutationDefaults = getPost20150101PackagesDissociatePackageIDDomainNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20150101EsCompatibleVersionsQueryKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/compatibleVersions', keyArgs] as const
}

export function get20150101EsCompatibleVersionsQueryOptions(
  options?: Parameters<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>[0],
) {
  return {
    queryKey: get20150101EsCompatibleVersionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es.compatibleVersions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsCompatibleVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsCompatibleVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150101EsCompatibleVersionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es.compatibleVersions.get({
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

export function get20150101PackagesPackageIDHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/packages/{PackageID}/history',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101PackagesPackageIDHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>[0],
) {
  return {
    queryKey: computed(() => get20150101PackagesPackageIDHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01']
        .packages(toValue(params))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101PackagesPackageIDHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101PackagesPackageIDHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150101PackagesPackageIDHistoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01']
          .packages(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101EsUpgradeDomainDomainNameHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/upgradeDomain/{DomainName}/history',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101EsUpgradeDomainDomainNameHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150101EsUpgradeDomainDomainNameHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .upgradeDomain(toValue(params))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsUpgradeDomainDomainNameHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsUpgradeDomainDomainNameHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20150101EsUpgradeDomainDomainNameHistoryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .upgradeDomain(toValue(params))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101EsUpgradeDomainDomainNameStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0]>,
) {
  return [
    '2015-01-01',
    '/2015-01-01/es/upgradeDomain/{DomainName}/status',
    toValue(params),
  ] as const
}

export function get20150101EsUpgradeDomainDomainNameStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150101EsUpgradeDomainDomainNameStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .upgradeDomain(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsUpgradeDomainDomainNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsUpgradeDomainDomainNameStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150101EsUpgradeDomainDomainNameStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .upgradeDomain(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101DomainQueryKey(
  options?: Parameters<(typeof client)['2015-01-01']['domain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/domain', keyArgs] as const
}

export function get20150101DomainQueryOptions(
  options?: Parameters<(typeof client)['2015-01-01']['domain']['get']>[0],
) {
  return {
    queryKey: get20150101DomainQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].domain.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150101Domain<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101DomainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-01-01']['domain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150101DomainQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].domain.get({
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

export function get20150101PackagesPackageIDDomainsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/packages/{PackageID}/domains',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101PackagesPackageIDDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>[0],
) {
  return {
    queryKey: computed(() => get20150101PackagesPackageIDDomainsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01']
        .packages(toValue(params))
        .domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101PackagesPackageIDDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['packages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101PackagesPackageIDDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150101PackagesPackageIDDomainsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01']
          .packages(toValue(params))
          .domains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101EsInstanceTypesElasticsearchVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['instanceTypes']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/instanceTypes/{ElasticsearchVersion}',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101EsInstanceTypesElasticsearchVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['instanceTypes']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      get20150101EsInstanceTypesElasticsearchVersionQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .instanceTypes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsInstanceTypesElasticsearchVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['instanceTypes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsInstanceTypesElasticsearchVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20150101EsInstanceTypesElasticsearchVersionQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .instanceTypes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101EsVersionsQueryKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/versions', keyArgs] as const
}

export function get20150101EsVersionsQueryOptions(
  options?: Parameters<(typeof client)['2015-01-01']['es']['versions']['get']>[0],
) {
  return {
    queryKey: get20150101EsVersionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-01-01']['es']['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150101EsVersionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es.versions.get({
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

export function get20150101DomainDomainNamePackagesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['domain']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/domain/{DomainName}/packages',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101DomainDomainNamePackagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['domain']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>[0],
) {
  return {
    queryKey: computed(() => get20150101DomainDomainNamePackagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01']
        .domain(toValue(params))
        .packages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101DomainDomainNamePackages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['domain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101DomainDomainNamePackagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150101DomainDomainNamePackagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01']
          .domain(toValue(params))
          .packages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101TagsArnQueryKey(
  options: Parameters<(typeof client)['2015-01-01']['tags']['#arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/tags/#arn', keyArgs] as const
}

export function get20150101TagsArnQueryOptions(
  options: Parameters<(typeof client)['2015-01-01']['tags']['#arn']['get']>[0],
) {
  return {
    queryKey: get20150101TagsArnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].tags['#arn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150101TagsArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101TagsArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2015-01-01']['tags']['#arn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150101TagsArnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].tags['#arn'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150101EsDomainDomainNameListVpcEndpointAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/listVpcEndpointAccess',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101EsDomainDomainNameListVpcEndpointAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20150101EsDomainDomainNameListVpcEndpointAccessQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .listVpcEndpointAccess.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsDomainDomainNameListVpcEndpointAccess<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2015-01-01']['es']['domain']
                >['listVpcEndpointAccess']['get']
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
                  (typeof client)['2015-01-01']['es']['domain']
                >['listVpcEndpointAccess']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsDomainDomainNameListVpcEndpointAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20150101EsDomainDomainNameListVpcEndpointAccessQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(toValue(params))
          .listVpcEndpointAccess.get({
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

export function get20150101EsDomainDomainNameVpcEndpointsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/vpcEndpoints',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20150101EsDomainDomainNameVpcEndpointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150101EsDomainDomainNameVpcEndpointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .vpcEndpoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150101EsDomainDomainNameVpcEndpoints<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150101EsDomainDomainNameVpcEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20150101EsDomainDomainNameVpcEndpointsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(toValue(params))
          .vpcEndpoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20150101EsPurchaseReservedInstanceOfferingMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/purchaseReservedInstanceOffering', 'POST'] as const
}

export function getPost20150101EsPurchaseReservedInstanceOfferingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsPurchaseReservedInstanceOfferingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.purchaseReservedInstanceOffering.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsPurchaseReservedInstanceOffering<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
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
  const mutationDefaults = getPost20150101EsPurchaseReservedInstanceOfferingMutationOptions<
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

export function getPut20150101EsCcsInboundConnectionConnectionIdRejectMutationKey() {
  return [
    '2015-01-01',
    '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}/reject',
    'PUT',
  ] as const
}

export function getPut20150101EsCcsInboundConnectionConnectionIdRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['reject']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
          >['reject']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['reject']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['reject']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150101EsCcsInboundConnectionConnectionIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.ccs
        .inboundConnection(toValue(params))
        .reject.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150101EsCcsInboundConnectionConnectionIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['reject']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
                >['reject']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
              >['reject']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']
              >['reject']['put']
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
  const mutationDefaults = getPut20150101EsCcsInboundConnectionConnectionIdRejectMutationOptions<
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

export function getPost20150101TagsRemovalMutationKey() {
  return ['2015-01-01', '/2015-01-01/tags-removal', 'POST'] as const
}

export function getPost20150101TagsRemovalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags-removal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['tags-removal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101TagsRemovalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01']['tags-removal'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101TagsRemoval<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags-removal']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['tags-removal']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[1]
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
  const mutationDefaults = getPost20150101TagsRemovalMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20150101EsDomainDomainNameRevokeVpcEndpointAccessMutationKey() {
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/revokeVpcEndpointAccess',
    'POST',
  ] as const
}

export function getPost20150101EsDomainDomainNameRevokeVpcEndpointAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['revokeVpcEndpointAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2015-01-01']['es']['domain']
          >['revokeVpcEndpointAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['revokeVpcEndpointAccess']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['revokeVpcEndpointAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsDomainDomainNameRevokeVpcEndpointAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es
        .domain(toValue(params))
        .revokeVpcEndpointAccess.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsDomainDomainNameRevokeVpcEndpointAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['revokeVpcEndpointAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-01-01']['es']['domain']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2015-01-01']['es']['domain']
                >['revokeVpcEndpointAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['2015-01-01']['es']['domain']
              >['revokeVpcEndpointAccess']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2015-01-01']['es']['domain']
              >['revokeVpcEndpointAccess']['post']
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
  const mutationDefaults = getPost20150101EsDomainDomainNameRevokeVpcEndpointAccessMutationOptions<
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

export function getPost20150101EsServiceSoftwareUpdateStartMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/serviceSoftwareUpdate/start', 'POST'] as const
}

export function getPost20150101EsServiceSoftwareUpdateStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsServiceSoftwareUpdateStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.serviceSoftwareUpdate.start.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsServiceSoftwareUpdateStart<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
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
  const mutationDefaults = getPost20150101EsServiceSoftwareUpdateStartMutationOptions<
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

export function getPost20150101PackagesUpdateMutationKey() {
  return ['2015-01-01', '/2015-01-01/packages/update', 'POST'] as const
}

export function getPost20150101PackagesUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101PackagesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].packages.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101PackagesUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[1]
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
  const mutationDefaults = getPost20150101PackagesUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20150101EsVpcEndpointsUpdateMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints/update', 'POST'] as const
}

export function getPost20150101EsVpcEndpointsUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsVpcEndpointsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.vpcEndpoints.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsVpcEndpointsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']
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
  const mutationDefaults = getPost20150101EsVpcEndpointsUpdateMutationOptions<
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

export function getPost20150101EsUpgradeDomainMutationKey() {
  return ['2015-01-01', '/2015-01-01/es/upgradeDomain', 'POST'] as const
}

export function getPost20150101EsUpgradeDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150101EsUpgradeDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-01-01'].es.upgradeDomain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150101EsUpgradeDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[1]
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
  const mutationDefaults = getPost20150101EsUpgradeDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
