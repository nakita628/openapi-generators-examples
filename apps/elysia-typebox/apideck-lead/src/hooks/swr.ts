import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getLeadKey() {
  return ['lead'] as const
}

export function getGetLeadLeadsKey(options: Parameters<typeof client.lead.leads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lead', '/lead/leads', keyArgs] as const
}

export function useGetLeadLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.lead.leads.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lead.leads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.lead.leads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeadLeadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.lead.leads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lead.leads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLeadLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.lead.leads.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lead.leads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.lead.leads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeadLeadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.lead.leads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lead.leads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLeadLeadsKey() {
  return ['lead', '/lead/leads', 'POST'] as const
}

export function usePostLeadLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.lead.leads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.lead.leads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.lead.leads.post>[0]
      options: Parameters<typeof client.lead.leads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLeadLeadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.lead.leads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.lead.leads.post>[0]
        options: Parameters<typeof client.lead.leads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.lead.leads.post>[0]
            options: Parameters<typeof client.lead.leads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.lead.leads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLeadLeadsIdKey(
  params: Parameters<typeof client.lead.leads>[0],
  options: Parameters<ReturnType<typeof client.lead.leads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['lead', '/lead/leads/{id}', params, keyArgs] as const
}

export function useGetLeadLeadsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lead.leads>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.lead.leads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeadLeadsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lead.leads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLeadLeadsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lead.leads>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.lead.leads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLeadLeadsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lead.leads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lead.leads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLeadLeadsIdKey() {
  return ['lead', '/lead/leads/{id}', 'DELETE'] as const
}

export function useDeleteLeadLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lead.leads>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lead.leads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lead.leads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lead.leads>['delete']>[0]
        options: Parameters<ReturnType<typeof client.lead.leads>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLeadLeadsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lead.leads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.lead.leads>['delete']>[0]
        options: Parameters<ReturnType<typeof client.lead.leads>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.lead.leads>['delete']>[0]
            options: Parameters<ReturnType<typeof client.lead.leads>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lead.leads(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLeadLeadsIdKey() {
  return ['lead', '/lead/leads/{id}', 'PATCH'] as const
}

export function usePatchLeadLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lead.leads>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lead.leads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lead.leads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lead.leads>['patch']>[0]
        options: Parameters<ReturnType<typeof client.lead.leads>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLeadLeadsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lead.leads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.lead.leads>['patch']>[0]
        options: Parameters<ReturnType<typeof client.lead.leads>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.lead.leads>['patch']>[0]
            options: Parameters<ReturnType<typeof client.lead.leads>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.lead.leads(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
