import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20150101Key() {
  return ['2015-01-01'] as const
}

export function getPut20150101EsCcsInboundConnectionConnectionIdAcceptKey() {
  return [
    '2015-01-01',
    '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}/accept',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150101EsCcsInboundConnectionConnectionIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.ccs
          .inboundConnection(params)
          .accept.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101TagsKey() {
  return ['2015-01-01', '/2015-01-01/tags', 'POST'] as const
}

export function usePost20150101Tags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['tags']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['tags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101TagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['tags']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['tags']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101PackagesAssociatePackageIDDomainNameKey() {
  return ['2015-01-01', '/2015-01-01/packages/associate/{PackageID}/{DomainName}', 'POST'] as const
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
>(
  params: Parameters<(typeof client)['2015-01-01']['packages']['associate']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101PackagesAssociatePackageIDDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['associate']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].packages
          .associate(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsDomainDomainNameAuthorizeVpcEndpointAccessKey() {
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/authorizeVpcEndpointAccess',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsDomainDomainNameAuthorizeVpcEndpointAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .authorizeVpcEndpointAccess.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsServiceSoftwareUpdateCancelKey() {
  return ['2015-01-01', '/2015-01-01/es/serviceSoftwareUpdate/cancel', 'POST'] as const
}

export function usePost20150101EsServiceSoftwareUpdateCancel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsServiceSoftwareUpdateCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.serviceSoftwareUpdate.cancel.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsDomainKey() {
  return ['2015-01-01', '/2015-01-01/es/domain', 'POST'] as const
}

export function usePost20150101EsDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.domain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsCcsOutboundConnectionKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/outboundConnection', 'POST'] as const
}

export function usePost20150101EsCcsOutboundConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsCcsOutboundConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.ccs.outboundConnection.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101PackagesKey() {
  return ['2015-01-01', '/2015-01-01/packages', 'POST'] as const
}

export function usePost20150101Packages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['packages']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['packages']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101PackagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['packages']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['packages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['packages']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['packages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].packages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150101EsVpcEndpointsKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints', keyArgs] as const
}

export function useGet20150101EsVpcEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsVpcEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.vpcEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsVpcEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsVpcEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.vpcEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150101EsVpcEndpointsKey() {
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints', 'POST'] as const
}

export function usePost20150101EsVpcEndpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsVpcEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.vpcEndpoints.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150101EsDomainDomainNameKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
) {
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}', params] as const
}

export function useGet20150101EsDomainDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.domain(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsDomainDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.domain(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20150101EsDomainDomainNameKey() {
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}', 'DELETE'] as const
}

export function useDelete20150101EsDomainDomainName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150101EsDomainDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['domain']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150101EsRoleKey() {
  return ['2015-01-01', '/2015-01-01/es/role', 'DELETE'] as const
}

export function useDelete20150101EsRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['role']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['role']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150101EsRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['role']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['role']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.role.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150101EsCcsInboundConnectionConnectionIdKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}', 'DELETE'] as const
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
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150101EsCcsInboundConnectionConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.ccs
          .inboundConnection(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150101EsCcsOutboundConnectionConnectionIdKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/outboundConnection/{ConnectionId}', 'DELETE'] as const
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
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150101EsCcsOutboundConnectionConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.ccs
          .outboundConnection(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150101PackagesPackageIDKey() {
  return ['2015-01-01', '/2015-01-01/packages/{PackageID}', 'DELETE'] as const
}

export function useDelete20150101PackagesPackageID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['packages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150101PackagesPackageIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01']
          .packages(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150101EsVpcEndpointsVpcEndpointIdKey() {
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints/{VpcEndpointId}', 'DELETE'] as const
}

export function useDelete20150101EsVpcEndpointsVpcEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150101EsVpcEndpointsVpcEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es
          .vpcEndpoints(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150101EsDomainDomainNameAutoTunesKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}/autoTunes', params, keyArgs] as const
}

export function useGet20150101EsDomainDomainNameAutoTunes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameAutoTunesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .autoTunes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsDomainDomainNameAutoTunes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameAutoTunesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['autoTunes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .autoTunes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsDomainDomainNameProgressKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}/progress', params, keyArgs] as const
}

export function useGet20150101EsDomainDomainNameProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameProgressKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsDomainDomainNameProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameProgressKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsDomainDomainNameConfigKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
) {
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}/config', params] as const
}

export function useGet20150101EsDomainDomainNameConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsDomainDomainNameConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150101EsDomainDomainNameConfigKey() {
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}/config', 'POST'] as const
}

export function usePost20150101EsDomainDomainNameConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsDomainDomainNameConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-01-01']['es']['domain']>['config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsDomainInfoKey() {
  return ['2015-01-01', '/2015-01-01/es/domain-info', 'POST'] as const
}

export function usePost20150101EsDomainInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain-info']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain-info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsDomainInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['domain-info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['domain-info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es['domain-info'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/instanceTypeLimits/{ElasticsearchVersion}/{InstanceType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20150101EsInstanceTypeLimitsElasticsearchVersionInstanceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .instanceTypeLimits(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsInstanceTypeLimitsElasticsearchVersionInstanceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsInstanceTypeLimitsElasticsearchVersionInstanceTypeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypeLimits']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .instanceTypeLimits(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150101EsCcsInboundConnectionSearchKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/inboundConnection/search', 'POST'] as const
}

export function usePost20150101EsCcsInboundConnectionSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsCcsInboundConnectionSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['inboundConnection']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.ccs.inboundConnection.search.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsCcsOutboundConnectionSearchKey() {
  return ['2015-01-01', '/2015-01-01/es/ccs/outboundConnection/search', 'POST'] as const
}

export function usePost20150101EsCcsOutboundConnectionSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsCcsOutboundConnectionSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['ccs']['outboundConnection']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.ccs.outboundConnection.search.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101PackagesDescribeKey() {
  return ['2015-01-01', '/2015-01-01/packages/describe', 'POST'] as const
}

export function usePost20150101PackagesDescribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['describe']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['describe']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101PackagesDescribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['describe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['packages']['describe']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].packages.describe.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150101EsReservedInstanceOfferingsKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/reservedInstanceOfferings', keyArgs] as const
}

export function useGet20150101EsReservedInstanceOfferings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsReservedInstanceOfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2015-01-01'].es.reservedInstanceOfferings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsReservedInstanceOfferings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsReservedInstanceOfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2015-01-01']['es']['reservedInstanceOfferings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2015-01-01'].es.reservedInstanceOfferings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsReservedInstancesKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/reservedInstances', keyArgs] as const
}

export function useGet20150101EsReservedInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsReservedInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.reservedInstances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsReservedInstances<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsReservedInstancesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['reservedInstances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.reservedInstances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150101EsVpcEndpointsDescribeKey() {
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints/describe', 'POST'] as const
}

export function usePost20150101EsVpcEndpointsDescribe<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsVpcEndpointsDescribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']>[0]
        options?: Parameters<
          (typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['vpcEndpoints']['describe']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.vpcEndpoints.describe.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101PackagesDissociatePackageIDDomainNameKey() {
  return ['2015-01-01', '/2015-01-01/packages/dissociate/{PackageID}/{DomainName}', 'POST'] as const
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
>(
  params: Parameters<(typeof client)['2015-01-01']['packages']['dissociate']>[0],
  params2: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101PackagesDissociatePackageIDDomainNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']['dissociate']>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].packages
          .dissociate(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150101EsCompatibleVersionsKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/compatibleVersions', keyArgs] as const
}

export function useGet20150101EsCompatibleVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsCompatibleVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.compatibleVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsCompatibleVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsCompatibleVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['compatibleVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.compatibleVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101PackagesPackageIDHistoryKey(
  params: Parameters<(typeof client)['2015-01-01']['packages']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/packages/{PackageID}/history', params, keyArgs] as const
}

export function useGet20150101PackagesPackageIDHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['packages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101PackagesPackageIDHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01']
          .packages(params)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101PackagesPackageIDHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['packages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101PackagesPackageIDHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['history']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01']
          .packages(params)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsUpgradeDomainDomainNameHistoryKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/upgradeDomain/{DomainName}/history',
    params,
    keyArgs,
  ] as const
}

export function useGet20150101EsUpgradeDomainDomainNameHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsUpgradeDomainDomainNameHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .upgradeDomain(params)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsUpgradeDomainDomainNameHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsUpgradeDomainDomainNameHistoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .upgradeDomain(params)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsUpgradeDomainDomainNameStatusKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0],
) {
  return ['2015-01-01', '/2015-01-01/es/upgradeDomain/{DomainName}/status', params] as const
}

export function useGet20150101EsUpgradeDomainDomainNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsUpgradeDomainDomainNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .upgradeDomain(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsUpgradeDomainDomainNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsUpgradeDomainDomainNameStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']>['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .upgradeDomain(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101DomainKey(
  options?: Parameters<(typeof client)['2015-01-01']['domain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/domain', keyArgs] as const
}

export function useGet20150101Domain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['domain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101DomainKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].domain.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101Domain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['domain']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101DomainKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['domain']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].domain.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101PackagesPackageIDDomainsKey(
  params: Parameters<(typeof client)['2015-01-01']['packages']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/packages/{PackageID}/domains', params, keyArgs] as const
}

export function useGet20150101PackagesPackageIDDomains<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['packages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101PackagesPackageIDDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01']
          .packages(params)
          .domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101PackagesPackageIDDomains<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['packages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101PackagesPackageIDDomainsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['packages']>['domains']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01']
          .packages(params)
          .domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsInstanceTypesElasticsearchVersionKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['instanceTypes']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/instanceTypes/{ElasticsearchVersion}',
    params,
    keyArgs,
  ] as const
}

export function useGet20150101EsInstanceTypesElasticsearchVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['instanceTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsInstanceTypesElasticsearchVersionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .instanceTypes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsInstanceTypesElasticsearchVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['instanceTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsInstanceTypesElasticsearchVersionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['instanceTypes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .instanceTypes(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsVersionsKey(
  options?: Parameters<(typeof client)['2015-01-01']['es']['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/versions', keyArgs] as const
}

export function useGet20150101EsVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['versions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-01-01']['es']['versions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es.versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101DomainDomainNamePackagesKey(
  params: Parameters<(typeof client)['2015-01-01']['domain']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/domain/{DomainName}/packages', params, keyArgs] as const
}

export function useGet20150101DomainDomainNamePackages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101DomainDomainNamePackagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01']
          .domain(params)
          .packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101DomainDomainNamePackages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101DomainDomainNamePackagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-01-01']['domain']>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01']
          .domain(params)
          .packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101TagsArnKey(
  options: Parameters<(typeof client)['2015-01-01']['tags']['#arn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/tags/#arn', keyArgs] as const
}

export function useGet20150101TagsArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2015-01-01']['tags']['#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101TagsArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].tags['#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101TagsArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2015-01-01']['tags']['#arn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101TagsArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['tags']['#arn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].tags['#arn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsDomainDomainNameListVpcEndpointAccessKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/listVpcEndpointAccess',
    params,
    keyArgs,
  ] as const
}

export function useGet20150101EsDomainDomainNameListVpcEndpointAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameListVpcEndpointAccessKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .listVpcEndpointAccess.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsDomainDomainNameListVpcEndpointAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['listVpcEndpointAccess']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameListVpcEndpointAccessKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .listVpcEndpointAccess.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150101EsDomainDomainNameVpcEndpointsKey(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-01-01', '/2015-01-01/es/domain/{DomainName}/vpcEndpoints', params, keyArgs] as const
}

export function useGet20150101EsDomainDomainNameVpcEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameVpcEndpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .vpcEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150101EsDomainDomainNameVpcEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150101EsDomainDomainNameVpcEndpointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-01-01']['es']['domain']>['vpcEndpoints']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .vpcEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150101EsPurchaseReservedInstanceOfferingKey() {
  return ['2015-01-01', '/2015-01-01/es/purchaseReservedInstanceOffering', 'POST'] as const
}

export function usePost20150101EsPurchaseReservedInstanceOffering<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsPurchaseReservedInstanceOfferingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['purchaseReservedInstanceOffering']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.purchaseReservedInstanceOffering.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut20150101EsCcsInboundConnectionConnectionIdRejectKey() {
  return [
    '2015-01-01',
    '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}/reject',
    'PUT',
  ] as const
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
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['ccs']['inboundConnection']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150101EsCcsInboundConnectionConnectionIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.ccs
          .inboundConnection(params)
          .reject.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101TagsRemovalKey() {
  return ['2015-01-01', '/2015-01-01/tags-removal', 'POST'] as const
}

export function usePost20150101TagsRemoval<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['tags-removal']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['tags-removal']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101TagsRemovalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['tags-removal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['tags-removal']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01']['tags-removal'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsDomainDomainNameRevokeVpcEndpointAccessKey() {
  return [
    '2015-01-01',
    '/2015-01-01/es/domain/{DomainName}/revokeVpcEndpointAccess',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client)['2015-01-01']['es']['domain']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsDomainDomainNameRevokeVpcEndpointAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es
          .domain(params)
          .revokeVpcEndpointAccess.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsServiceSoftwareUpdateStartKey() {
  return ['2015-01-01', '/2015-01-01/es/serviceSoftwareUpdate/start', 'POST'] as const
}

export function usePost20150101EsServiceSoftwareUpdateStart<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
      >[0]
      options?: Parameters<
        (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsServiceSoftwareUpdateStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
        >[0]
        options?: Parameters<
          (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['serviceSoftwareUpdate']['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.serviceSoftwareUpdate.start.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101PackagesUpdateKey() {
  return ['2015-01-01', '/2015-01-01/packages/update', 'POST'] as const
}

export function usePost20150101PackagesUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101PackagesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['packages']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['packages']['update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].packages.update.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsVpcEndpointsUpdateKey() {
  return ['2015-01-01', '/2015-01-01/es/vpcEndpoints/update', 'POST'] as const
}

export function usePost20150101EsVpcEndpointsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsVpcEndpointsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']>[0]
        options?: Parameters<
          (typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client)['2015-01-01']['es']['vpcEndpoints']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.vpcEndpoints.update.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150101EsUpgradeDomainKey() {
  return ['2015-01-01', '/2015-01-01/es/upgradeDomain', 'POST'] as const
}

export function usePost20150101EsUpgradeDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[0]
      options?: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150101EsUpgradeDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[0]
        options?: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[0]
            options?: Parameters<(typeof client)['2015-01-01']['es']['upgradeDomain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-01-01'].es.upgradeDomain.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
