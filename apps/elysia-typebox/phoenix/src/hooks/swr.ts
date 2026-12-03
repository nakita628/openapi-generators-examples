import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAgentsKey() {
  return ['agents'] as const
}

export function getArizePhoenixVersionKey() {
  return ['arize_phoenix_version'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getHealthzKey() {
  return ['healthz'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getReadyzKey() {
  return ['readyz'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1AnnotationConfigsKey(
  options?: Parameters<typeof client.v1.annotation_configs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/annotation_configs', keyArgs] as const
}

export function useGetV1AnnotationConfigs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.annotation_configs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.annotation_configs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.annotation_configs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AnnotationConfigsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.annotation_configs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.annotation_configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AnnotationConfigs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.annotation_configs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.annotation_configs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.annotation_configs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AnnotationConfigsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.annotation_configs.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.annotation_configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AnnotationConfigsKey() {
  return ['v1', '/v1/annotation_configs', 'POST'] as const
}

export function usePostV1AnnotationConfigs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.annotation_configs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.annotation_configs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.annotation_configs.post>[0]
      options?: Parameters<typeof client.v1.annotation_configs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AnnotationConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.annotation_configs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.annotation_configs.post>[0]
        options?: Parameters<typeof client.v1.annotation_configs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.annotation_configs.post>[0]
            options?: Parameters<typeof client.v1.annotation_configs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.annotation_configs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AnnotationConfigsConfigIdentifierKey(
  params: Parameters<typeof client.v1.annotation_configs>[0],
) {
  return ['v1', '/v1/annotation_configs/{config_identifier}', params] as const
}

export function useGetV1AnnotationConfigsConfigIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.annotation_configs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AnnotationConfigsConfigIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.annotation_configs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AnnotationConfigsConfigIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.annotation_configs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AnnotationConfigsConfigIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.annotation_configs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AnnotationConfigsConfigIdKey() {
  return ['v1', '/v1/annotation_configs/{config_id}', 'PUT'] as const
}

export function usePutV1AnnotationConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.annotation_configs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AnnotationConfigsConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .annotation_configs(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AnnotationConfigsConfigIdKey() {
  return ['v1', '/v1/annotation_configs/{config_id}', 'DELETE'] as const
}

export function useDeleteV1AnnotationConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.annotation_configs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AnnotationConfigsConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.annotation_configs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.annotation_configs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .annotation_configs(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierAnnotationConfigsKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/annotation_configs', params, keyArgs] as const
}

export function useGetV1ProjectsProjectIdentifierAnnotationConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierAnnotationConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .annotation_configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifierAnnotationConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierAnnotationConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .annotation_configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProjectsProjectIdentifierAnnotationConfigsKey() {
  return ['v1', '/v1/projects/{project_identifier}/annotation_configs', 'PUT'] as const
}

export function usePutV1ProjectsProjectIdentifierAnnotationConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProjectsProjectIdentifierAnnotationConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['annotation_configs']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .annotation_configs.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierKey() {
  return [
    'v1',
    '/v1/projects/{project_identifier}/annotation_configs/{config_identifier}',
    'PUT',
  ] as const
}

export function usePutV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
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
              ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .annotation_configs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierKey() {
  return [
    'v1',
    '/v1/projects/{project_identifier}/annotation_configs/{config_identifier}',
    'DELETE',
  ] as const
}

export function useDeleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['annotation_configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1ProjectsProjectIdentifierAnnotationConfigsConfigIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['annotation_configs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .annotation_configs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierSpanAnnotationsKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/span_annotations', params, keyArgs] as const
}

export function useGetV1ProjectsProjectIdentifierSpanAnnotations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSpanAnnotationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).span_annotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifierSpanAnnotations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSpanAnnotationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).span_annotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectIdentifierSpanAnnotationsKey() {
  return ['v1', '/v1/projects/{project_identifier}/span_annotations', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectIdentifierSpanAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectIdentifierSpanAnnotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['span_annotations']['delete']>[1]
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
              ReturnType<typeof client.v1.projects>['span_annotations']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['span_annotations']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .span_annotations.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierTraceAnnotationsKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/trace_annotations', params, keyArgs] as const
}

export function useGetV1ProjectsProjectIdentifierTraceAnnotations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierTraceAnnotationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .trace_annotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifierTraceAnnotations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierTraceAnnotationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .trace_annotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectIdentifierTraceAnnotationsKey() {
  return ['v1', '/v1/projects/{project_identifier}/trace_annotations', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectIdentifierTraceAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.projects>['trace_annotations']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectIdentifierTraceAnnotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['trace_annotations']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.projects>['trace_annotations']['delete']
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
              ReturnType<typeof client.v1.projects>['trace_annotations']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['trace_annotations']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .trace_annotations.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierSessionAnnotationsKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/session_annotations', params, keyArgs] as const
}

export function useGetV1ProjectsProjectIdentifierSessionAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSessionAnnotationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .session_annotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifierSessionAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSessionAnnotationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .session_annotations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectIdentifierSessionAnnotationsKey() {
  return ['v1', '/v1/projects/{project_identifier}/session_annotations', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectIdentifierSessionAnnotations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.projects>['session_annotations']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectIdentifierSessionAnnotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['session_annotations']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.projects>['session_annotations']['delete']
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
              ReturnType<typeof client.v1.projects>['session_annotations']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['session_annotations']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .session_annotations.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetLabelsKey(
  options?: Parameters<typeof client.v1.dataset_labels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/dataset_labels', keyArgs] as const
}

export function useGetV1DatasetLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset_labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataset_labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.dataset_labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetLabelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.dataset_labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.dataset_labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset_labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataset_labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.dataset_labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetLabelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.dataset_labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.dataset_labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DatasetLabelsKey() {
  return ['v1', '/v1/dataset_labels', 'POST'] as const
}

export function usePostV1DatasetLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset_labels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataset_labels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataset_labels.post>[0]
      options?: Parameters<typeof client.v1.dataset_labels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DatasetLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.dataset_labels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataset_labels.post>[0]
        options?: Parameters<typeof client.v1.dataset_labels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataset_labels.post>[0]
            options?: Parameters<typeof client.v1.dataset_labels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataset_labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetLabelsLabelIdKey(
  params: Parameters<typeof client.v1.dataset_labels>[0],
) {
  return ['v1', '/v1/dataset_labels/{label_id}', params] as const
}

export function useGetV1DatasetLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.dataset_labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetLabelsLabelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.dataset_labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.dataset_labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetLabelsLabelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.dataset_labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DatasetLabelsLabelIdKey() {
  return ['v1', '/v1/dataset_labels/{label_id}', 'DELETE'] as const
}

export function useDeleteV1DatasetLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.dataset_labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DatasetLabelsLabelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataset_labels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1DatasetLabelsLabelIdKey() {
  return ['v1', '/v1/dataset_labels/{label_id}', 'PATCH'] as const
}

export function usePatchV1DatasetLabelsLabelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.dataset_labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DatasetLabelsLabelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.dataset_labels>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.dataset_labels>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataset_labels(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetsDatasetIdentifierLabelsKey(
  params: Parameters<typeof client.v1.datasets>[0],
) {
  return ['v1', '/v1/datasets/{dataset_identifier}/labels', params] as const
}

export function useGetV1DatasetsDatasetIdentifierLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsDatasetIdentifierLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsDatasetIdentifierLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsDatasetIdentifierLabelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1DatasetsDatasetIdentifierLabelsKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/labels', 'PUT'] as const
}

export function usePutV1DatasetsDatasetIdentifierLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1DatasetsDatasetIdentifierLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['labels']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['labels']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.datasets(params).labels.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1DatasetsDatasetIdentifierLabelsLabelIdKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/labels/{label_id}', 'PUT'] as const
}

export function usePutV1DatasetsDatasetIdentifierLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.datasets>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1DatasetsDatasetIdentifierLabelsLabelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .datasets(params)
          .labels(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DatasetsDatasetIdentifierLabelsLabelIdKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/labels/{label_id}', 'DELETE'] as const
}

export function useDeleteV1DatasetsDatasetIdentifierLabelsLabelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.datasets>['labels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DatasetsDatasetIdentifierLabelsLabelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['labels']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .datasets(params)
          .labels(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetsKey(options?: Parameters<typeof client.v1.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets', keyArgs] as const
}

export function useGetV1Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DatasetsIdKey(params: Parameters<typeof client.v1.datasets>[0]) {
  return ['v1', '/v1/datasets/{id}', params] as const
}

export function useGetV1DatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1DatasetsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1DatasetsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DatasetsIdKey() {
  return ['v1', '/v1/datasets/{id}', 'DELETE'] as const
}

export function useDeleteV1DatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DatasetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.datasets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetsIdVersionsKey(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.datasets>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/versions', params, keyArgs] as const
}

export function useGetV1DatasetsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DatasetsUploadKey() {
  return ['v1', '/v1/datasets/upload', 'POST'] as const
}

export function usePostV1DatasetsUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.upload.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.upload.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.datasets.upload.post>[0]
      options?: Parameters<typeof client.v1.datasets.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DatasetsUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.datasets.upload.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.datasets.upload.post>[0]
        options?: Parameters<typeof client.v1.datasets.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.datasets.upload.post>[0]
            options?: Parameters<typeof client.v1.datasets.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.datasets.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetsIdExamplesKey(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/examples', params, keyArgs] as const
}

export function useGetV1DatasetsIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdExamplesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdExamplesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DatasetsIdExamplesKey() {
  return ['v1', '/v1/datasets/{id}/examples', 'DELETE'] as const
}

export function useDeleteV1DatasetsIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DatasetsIdExamplesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['examples']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.datasets>['examples']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .datasets(params)
          .examples.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetsDatasetIdentifierSplitsKey(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{dataset_identifier}/splits', params, keyArgs] as const
}

export function useGetV1DatasetsDatasetIdentifierSplits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsDatasetIdentifierSplitsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).splits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsDatasetIdentifierSplits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsDatasetIdentifierSplitsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).splits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DatasetsDatasetIdentifierSplitsKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/splits', 'POST'] as const
}

export function usePostV1DatasetsDatasetIdentifierSplits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DatasetsDatasetIdentifierSplitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['splits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['splits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.datasets(params).splits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DatasetsDatasetIdentifierSplitsSplitIdKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/splits/{split_id}', 'DELETE'] as const
}

export function useDeleteV1DatasetsDatasetIdentifierSplitsSplitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.datasets>['splits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DatasetsDatasetIdentifierSplitsSplitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .datasets(params)
          .splits(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1DatasetsDatasetIdentifierSplitsSplitIdKey() {
  return ['v1', '/v1/datasets/{dataset_identifier}/splits/{split_id}', 'PATCH'] as const
}

export function usePatchV1DatasetsDatasetIdentifierSplitsSplitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  params2: Parameters<ReturnType<typeof client.v1.datasets>['splits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DatasetsDatasetIdentifierSplitsSplitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.datasets>['splits']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .datasets(params)
          .splits(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetsIdCsvKey(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.datasets>['csv']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/csv', params, keyArgs] as const
}

export function useGetV1DatasetsIdCsv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['csv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdCsvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsIdCsv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['csv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdCsvKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DatasetsIdJsonlKey(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/jsonl', params, keyArgs] as const
}

export function useGetV1DatasetsIdJsonl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdJsonlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).jsonl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsIdJsonl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdJsonlKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).jsonl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DatasetsIdJsonlOpenaiFtKey(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/jsonl/openai_ft', params, keyArgs] as const
}

export function useGetV1DatasetsIdJsonlOpenaiFt<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdJsonlOpenaiFtKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).jsonl.openai_ft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsIdJsonlOpenaiFt<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdJsonlOpenaiFtKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_ft']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).jsonl.openai_ft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DatasetsIdJsonlOpenaiEvalsKey(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{id}/jsonl/openai_evals', params, keyArgs] as const
}

export function useGetV1DatasetsIdJsonlOpenaiEvals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdJsonlOpenaiEvalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .datasets(params)
          .jsonl.openai_evals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsIdJsonlOpenaiEvals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsIdJsonlOpenaiEvalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['jsonl']['openai_evals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .datasets(params)
          .jsonl.openai_evals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DatasetsDatasetIdExperimentsKey(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets/{dataset_id}/experiments', params, keyArgs] as const
}

export function useGetV1DatasetsDatasetIdExperiments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsDatasetIdExperimentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsDatasetIdExperiments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsDatasetIdExperimentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DatasetsDatasetIdExperimentsKey() {
  return ['v1', '/v1/datasets/{dataset_id}/experiments', 'POST'] as const
}

export function usePostV1DatasetsDatasetIdExperiments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DatasetsDatasetIdExperimentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['experiments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['experiments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .datasets(params)
          .experiments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ExperimentsExperimentIdKey(
  params: Parameters<typeof client.v1.experiments>[0],
) {
  return ['v1', '/v1/experiments/{experiment_id}', params] as const
}

export function useGetV1ExperimentsExperimentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExperimentsExperimentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ExperimentsExperimentIdKey() {
  return ['v1', '/v1/experiments/{experiment_id}', 'DELETE'] as const
}

export function useDeleteV1ExperimentsExperimentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ExperimentsExperimentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.experiments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.experiments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ExperimentsExperimentIdKey() {
  return ['v1', '/v1/experiments/{experiment_id}', 'PATCH'] as const
}

export function usePatchV1ExperimentsExperimentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ExperimentsExperimentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.experiments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.experiments(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ExperimentsExperimentIdIncompleteRunsKey(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: Parameters<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/experiments/{experiment_id}/incomplete-runs', params, keyArgs] as const
}

export function useGetV1ExperimentsExperimentIdIncompleteRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdIncompleteRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .experiments(params)
          ['incomplete-runs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExperimentsExperimentIdIncompleteRuns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdIncompleteRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .experiments(params)
          ['incomplete-runs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ExperimentsExperimentIdJsonKey(
  params: Parameters<typeof client.v1.experiments>[0],
) {
  return ['v1', '/v1/experiments/{experiment_id}/json', params] as const
}

export function useGetV1ExperimentsExperimentIdJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).json.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExperimentsExperimentIdJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).json.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ExperimentsExperimentIdCsvKey(
  params: Parameters<typeof client.v1.experiments>[0],
) {
  return ['v1', '/v1/experiments/{experiment_id}/csv', params] as const
}

export function useGetV1ExperimentsExperimentIdCsv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['csv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdCsvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExperimentsExperimentIdCsv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['csv']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdCsvKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['csv']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ExperimentsExperimentIdTagsKey(
  params: Parameters<typeof client.v1.experiments>[0],
) {
  return ['v1', '/v1/experiments/{experiment_id}/tags', params] as const
}

export function useGetV1ExperimentsExperimentIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExperimentsExperimentIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ExperimentsExperimentIdTagsKey() {
  return ['v1', '/v1/experiments/{experiment_id}/tags', 'POST'] as const
}

export function usePostV1ExperimentsExperimentIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExperimentsExperimentIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.experiments>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.experiments(params).tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ExperimentsExperimentIdTagsTagIdentifierKey() {
  return ['v1', '/v1/experiments/{experiment_id}/tags/{tag_identifier}', 'DELETE'] as const
}

export function useDeleteV1ExperimentsExperimentIdTagsTagIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  params2: Parameters<ReturnType<typeof client.v1.experiments>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ExperimentsExperimentIdTagsTagIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.experiments>['tags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .experiments(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ExperimentsExperimentIdRunsKey(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/experiments/{experiment_id}/runs', params, keyArgs] as const
}

export function useGetV1ExperimentsExperimentIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExperimentsExperimentIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.experiments(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ExperimentsExperimentIdRunsKey() {
  return ['v1', '/v1/experiments/{experiment_id}/runs', 'POST'] as const
}

export function usePostV1ExperimentsExperimentIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExperimentsExperimentIdRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.experiments>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.experiments>['runs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.experiments(params).runs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ExperimentsExperimentIdIncompleteEvaluationsKey(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/experiments/{experiment_id}/incomplete-evaluations', params, keyArgs] as const
}

export function useGetV1ExperimentsExperimentIdIncompleteEvaluations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdIncompleteEvaluationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .experiments(params)
          ['incomplete-evaluations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ExperimentsExperimentIdIncompleteEvaluations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.experiments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ExperimentsExperimentIdIncompleteEvaluationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.experiments>['incomplete-evaluations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .experiments(params)
          ['incomplete-evaluations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ExperimentEvaluationsKey() {
  return ['v1', '/v1/experiment_evaluations', 'POST'] as const
}

export function usePostV1ExperimentEvaluations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.experiment_evaluations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.experiment_evaluations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.experiment_evaluations.post>[0]
      options?: Parameters<typeof client.v1.experiment_evaluations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ExperimentEvaluationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.experiment_evaluations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.experiment_evaluations.post>[0]
        options?: Parameters<typeof client.v1.experiment_evaluations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.experiment_evaluations.post>[0]
            options?: Parameters<typeof client.v1.experiment_evaluations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.experiment_evaluations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierTracesKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['traces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/traces', params, keyArgs] as const
}

export function useGetV1ProjectsProjectIdentifierTraces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['traces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierTracesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).traces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifierTraces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['traces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierTracesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).traces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectIdentifierTracesKey() {
  return ['v1', '/v1/projects/{project_identifier}/traces', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectIdentifierTraces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectIdentifierTracesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['traces']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.projects>['traces']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .traces.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TraceAnnotationsKey() {
  return ['v1', '/v1/trace_annotations', 'POST'] as const
}

export function usePostV1TraceAnnotations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.trace_annotations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.trace_annotations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.trace_annotations.post>[0]
      options?: Parameters<typeof client.v1.trace_annotations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TraceAnnotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.trace_annotations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.trace_annotations.post>[0]
        options?: Parameters<typeof client.v1.trace_annotations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.trace_annotations.post>[0]
            options?: Parameters<typeof client.v1.trace_annotations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.trace_annotations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TraceNotesKey() {
  return ['v1', '/v1/trace_notes', 'POST'] as const
}

export function usePostV1TraceNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.trace_notes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.trace_notes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.trace_notes.post>[0]
      options?: Parameters<typeof client.v1.trace_notes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TraceNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.trace_notes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.trace_notes.post>[0]
        options?: Parameters<typeof client.v1.trace_notes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.trace_notes.post>[0]
            options?: Parameters<typeof client.v1.trace_notes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.trace_notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TracesTransferKey() {
  return ['v1', '/v1/traces/transfer', 'POST'] as const
}

export function usePostV1TracesTransfer<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.traces.transfer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.traces.transfer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.traces.transfer.post>[0]
      options?: Parameters<typeof client.v1.traces.transfer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TracesTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.traces.transfer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.traces.transfer.post>[0]
        options?: Parameters<typeof client.v1.traces.transfer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.traces.transfer.post>[0]
            options?: Parameters<typeof client.v1.traces.transfer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.traces.transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TracesTraceIdentifierKey() {
  return ['v1', '/v1/traces/{trace_identifier}', 'DELETE'] as const
}

export function useDeleteV1TracesTraceIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.traces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.traces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.traces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TracesTraceIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.traces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.traces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.traces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierSpansOtlpv1Key(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/spans/otlpv1', params, keyArgs] as const
}

export function useGetV1ProjectsProjectIdentifierSpansOtlpv1<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSpansOtlpv1Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).spans.otlpv1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifierSpansOtlpv1<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSpansOtlpv1Key(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['otlpv1']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).spans.otlpv1.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierSpansKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/spans', params, keyArgs] as const
}

export function useGetV1ProjectsProjectIdentifierSpans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSpansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).spans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifierSpans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSpansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).spans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectIdentifierSpansKey() {
  return ['v1', '/v1/projects/{project_identifier}/spans', 'POST'] as const
}

export function usePostV1ProjectsProjectIdentifierSpans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectIdentifierSpansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['spans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['spans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.projects(params).spans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SpanAnnotationsKey() {
  return ['v1', '/v1/span_annotations', 'POST'] as const
}

export function usePostV1SpanAnnotations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.span_annotations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.span_annotations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.span_annotations.post>[0]
      options?: Parameters<typeof client.v1.span_annotations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SpanAnnotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.span_annotations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.span_annotations.post>[0]
        options?: Parameters<typeof client.v1.span_annotations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.span_annotations.post>[0]
            options?: Parameters<typeof client.v1.span_annotations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.span_annotations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SpanNotesKey() {
  return ['v1', '/v1/span_notes', 'POST'] as const
}

export function usePostV1SpanNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.span_notes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.span_notes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.span_notes.post>[0]
      options?: Parameters<typeof client.v1.span_notes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SpanNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.span_notes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.span_notes.post>[0]
        options?: Parameters<typeof client.v1.span_notes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.span_notes.post>[0]
            options?: Parameters<typeof client.v1.span_notes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.span_notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SpansSpanIdentifierKey(params: Parameters<typeof client.v1.spans>[0]) {
  return ['v1', '/v1/spans/{span_identifier}', params] as const
}

export function useGetV1SpansSpanIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.spans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.spans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SpansSpanIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.spans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SpansSpanIdentifier<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.spans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.spans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SpansSpanIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.spans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.spans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1SpansSpanIdentifierKey() {
  return ['v1', '/v1/spans/{span_identifier}', 'DELETE'] as const
}

export function useDeleteV1SpansSpanIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.spans>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.spans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.spans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SpansSpanIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.spans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.spans>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.spans(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PromptsKey(options?: Parameters<typeof client.v1.prompts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/prompts', keyArgs] as const
}

export function useGetV1Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.prompts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.prompts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.prompts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.prompts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.prompts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PromptsKey() {
  return ['v1', '/v1/prompts', 'POST'] as const
}

export function usePostV1Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.prompts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.prompts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.prompts.post>[0]
      options?: Parameters<typeof client.v1.prompts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PromptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.prompts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.prompts.post>[0]
        options?: Parameters<typeof client.v1.prompts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.prompts.post>[0]
            options?: Parameters<typeof client.v1.prompts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.prompts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PromptsPromptIdentifierVersionsKey(
  params: Parameters<typeof client.v1.prompts>[0],
  options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/prompts/{prompt_identifier}/versions', params, keyArgs] as const
}

export function useGetV1PromptsPromptIdentifierVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptsPromptIdentifierVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompts(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PromptsPromptIdentifierVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptsPromptIdentifierVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompts(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PromptsPromptIdentifierVersionsKey() {
  return ['v1', '/v1/prompts/{prompt_identifier}/versions', 'POST'] as const
}

export function usePostV1PromptsPromptIdentifierVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PromptsPromptIdentifierVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.prompts>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.prompts(params).versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PromptVersionsPromptVersionIdKey(
  params: Parameters<typeof client.v1.prompt_versions>[0],
) {
  return ['v1', '/v1/prompt_versions/{prompt_version_id}', params] as const
}

export function useGetV1PromptVersionsPromptVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompt_versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptVersionsPromptVersionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompt_versions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PromptVersionsPromptVersionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompt_versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptVersionsPromptVersionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompt_versions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PromptsPromptIdentifierTagsTagNameKey(
  params: Parameters<typeof client.v1.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.prompts>['tags']>[0],
) {
  return ['v1', '/v1/prompts/{prompt_identifier}/tags/{tag_name}', params, params2] as const
}

export function useGetV1PromptsPromptIdentifierTagsTagName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.prompts>['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptsPromptIdentifierTagsTagNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompts(params).tags(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PromptsPromptIdentifierTagsTagName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  params2: Parameters<ReturnType<typeof client.v1.prompts>['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptsPromptIdentifierTagsTagNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.prompts>['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompts(params).tags(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PromptsPromptIdentifierLatestKey(
  params: Parameters<typeof client.v1.prompts>[0],
) {
  return ['v1', '/v1/prompts/{prompt_identifier}/latest', params] as const
}

export function useGetV1PromptsPromptIdentifierLatest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.prompts>['latest']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptsPromptIdentifierLatestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompts(params).latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PromptsPromptIdentifierLatest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.prompts>['latest']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptsPromptIdentifierLatestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['latest']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompts(params).latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PromptVersionsPromptVersionIdTagsKey(
  params: Parameters<typeof client.v1.prompt_versions>[0],
  options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/prompt_versions/{prompt_version_id}/tags', params, keyArgs] as const
}

export function useGetV1PromptVersionsPromptVersionIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompt_versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptVersionsPromptVersionIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompt_versions(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PromptVersionsPromptVersionIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompt_versions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PromptVersionsPromptVersionIdTagsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.prompt_versions(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PromptVersionsPromptVersionIdTagsKey() {
  return ['v1', '/v1/prompt_versions/{prompt_version_id}/tags', 'POST'] as const
}

export function usePostV1PromptVersionsPromptVersionIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompt_versions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PromptVersionsPromptVersionIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .prompt_versions(params)
          .tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PromptVersionsPromptVersionIdTagsTagNameKey() {
  return ['v1', '/v1/prompt_versions/{prompt_version_id}/tags/{tag_name}', 'DELETE'] as const
}

export function useDeleteV1PromptVersionsPromptVersionIdTagsTagName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompt_versions>[0],
  params2: Parameters<ReturnType<typeof client.v1.prompt_versions>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PromptVersionsPromptVersionIdTagsTagNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.prompt_versions>['tags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .prompt_versions(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PromptsPromptIdentifierKey() {
  return ['v1', '/v1/prompts/{prompt_identifier}', 'DELETE'] as const
}

export function useDeleteV1PromptsPromptIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PromptsPromptIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.prompts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.prompts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1PromptsPromptIdentifierKey() {
  return ['v1', '/v1/prompts/{prompt_identifier}', 'PATCH'] as const
}

export function usePatchV1PromptsPromptIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.prompts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1PromptsPromptIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.prompts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.prompts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.prompts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsKey(options?: Parameters<typeof client.v1.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects', keyArgs] as const
}

export function useGetV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsKey() {
  return ['v1', '/v1/projects', 'POST'] as const
}

export function usePostV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.projects.post>[0]
      options?: Parameters<typeof client.v1.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.projects.post>[0]
        options?: Parameters<typeof client.v1.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.projects.post>[0]
            options?: Parameters<typeof client.v1.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierKey(
  params: Parameters<typeof client.v1.projects>[0],
) {
  return ['v1', '/v1/projects/{project_identifier}', params] as const
}

export function useGetV1ProjectsProjectIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProjectsProjectIdentifierKey() {
  return ['v1', '/v1/projects/{project_identifier}', 'PUT'] as const
}

export function usePutV1ProjectsProjectIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProjectsProjectIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.projects(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectIdentifierKey() {
  return ['v1', '/v1/projects/{project_identifier}', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.projects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ProjectsProjectIdentifierRetentionKey() {
  return ['v1', '/v1/projects/{project_identifier}/retention', 'PATCH'] as const
}

export function usePatchV1ProjectsProjectIdentifierRetention<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['retention']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['retention']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ProjectsProjectIdentifierRetentionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['retention']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['retention']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .retention.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ModelProvidersKey() {
  return ['v1', '/v1/model_providers'] as const
}

export function useGetV1ModelProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.model_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.model_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.model_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ModelProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.model_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.model_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ModelProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.model_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.model_providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.model_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ModelProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.model_providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.model_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CustomModelProvidersKey(
  options?: Parameters<typeof client.v1.custom_model_providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/custom_model_providers', keyArgs] as const
}

export function useGetV1CustomModelProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.custom_model_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomModelProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.custom_model_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CustomModelProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.custom_model_providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomModelProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.custom_model_providers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.custom_model_providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SessionsSessionIdentifierKey(
  params: Parameters<typeof client.v1.sessions>[0],
) {
  return ['v1', '/v1/sessions/{session_identifier}', params] as const
}

export function useGetV1SessionsSessionIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionsSessionIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SessionsSessionIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SessionsSessionIdentifierKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1SessionsSessionIdentifierKey() {
  return ['v1', '/v1/sessions/{session_identifier}', 'DELETE'] as const
}

export function useDeleteV1SessionsSessionIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SessionsSessionIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sessions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sessions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sessions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SessionsDeleteKey() {
  return ['v1', '/v1/sessions/delete', 'POST'] as const
}

export function usePostV1SessionsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sessions.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sessions.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sessions.delete.post>[0]
      options?: Parameters<typeof client.v1.sessions.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SessionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sessions.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sessions.delete.post>[0]
        options?: Parameters<typeof client.v1.sessions.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sessions.delete.post>[0]
            options?: Parameters<typeof client.v1.sessions.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sessions.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdentifierSessionsKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_identifier}/sessions', params, keyArgs] as const
}

export function useGetV1ProjectsProjectIdentifierSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdentifierSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdentifierSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1SessionAnnotationsKey() {
  return ['v1', '/v1/session_annotations', 'POST'] as const
}

export function usePostV1SessionAnnotations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.session_annotations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.session_annotations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.session_annotations.post>[0]
      options?: Parameters<typeof client.v1.session_annotations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SessionAnnotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.session_annotations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.session_annotations.post>[0]
        options?: Parameters<typeof client.v1.session_annotations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.session_annotations.post>[0]
            options?: Parameters<typeof client.v1.session_annotations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.session_annotations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SessionNotesKey() {
  return ['v1', '/v1/session_notes', 'POST'] as const
}

export function usePostV1SessionNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.session_notes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.session_notes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.session_notes.post>[0]
      options?: Parameters<typeof client.v1.session_notes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SessionNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.session_notes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.session_notes.post>[0]
        options?: Parameters<typeof client.v1.session_notes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.session_notes.post>[0]
            options?: Parameters<typeof client.v1.session_notes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.session_notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DocumentAnnotationsKey() {
  return ['v1', '/v1/document_annotations', 'POST'] as const
}

export function usePostV1DocumentAnnotations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.document_annotations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.document_annotations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.document_annotations.post>[0]
      options?: Parameters<typeof client.v1.document_annotations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DocumentAnnotationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.document_annotations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.document_annotations.post>[0]
        options?: Parameters<typeof client.v1.document_annotations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.document_annotations.post>[0]
            options?: Parameters<typeof client.v1.document_annotations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.document_annotations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserKey() {
  return ['v1', '/v1/user'] as const
}

export function useGetV1User<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1User<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersKey(options?: Parameters<typeof client.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users', keyArgs] as const
}

export function useGetV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UsersKey() {
  return ['v1', '/v1/users', 'POST'] as const
}

export function usePostV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.post>[0]
      options?: Parameters<typeof client.v1.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.post>[0]
        options?: Parameters<typeof client.v1.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.post>[0]
            options?: Parameters<typeof client.v1.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersUserIdKey() {
  return ['v1', '/v1/users/{user_id}', 'DELETE'] as const
}

export function useDeleteV1UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1SecretsKey() {
  return ['v1', '/v1/secrets', 'PUT'] as const
}

export function usePutV1Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.secrets.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.secrets.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.secrets.put>[0]
      options?: Parameters<typeof client.v1.secrets.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.secrets.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.secrets.put>[0]
        options?: Parameters<typeof client.v1.secrets.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.secrets.put>[0]
            options?: Parameters<typeof client.v1.secrets.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.secrets.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserApiKeysKey() {
  return ['v1', '/v1/user/api_keys'] as const
}

export function useGetV1UserApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.user.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UserApiKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.user.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UserApiKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UserApiKeysKey() {
  return ['v1', '/v1/user/api_keys', 'POST'] as const
}

export function usePostV1UserApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.api_keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.user.api_keys.post>[0]
      options?: Parameters<typeof client.v1.user.api_keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.user.api_keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.user.api_keys.post>[0]
        options?: Parameters<typeof client.v1.user.api_keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.user.api_keys.post>[0]
            options?: Parameters<typeof client.v1.user.api_keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.user.api_keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersApiKeysKey(
  options?: Parameters<typeof client.v1.users.api_keys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/api_keys', keyArgs] as const
}

export function useGetV1UsersApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersApiKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.users.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersApiKeysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.users.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1UserApiKeysApiKeyIdKey() {
  return ['v1', '/v1/user/api_keys/{api_key_id}', 'DELETE'] as const
}

export function useDeleteV1UserApiKeysApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.user.api_keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.user.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.user.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UserApiKeysApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.user.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.user.api_keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.user.api_keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SystemApiKeysKey() {
  return ['v1', '/v1/system/api_keys'] as const
}

export function useGetV1SystemApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.system.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.system.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.system.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1SystemApiKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.system.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.system.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SystemApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.system.api_keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.system.api_keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.system.api_keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1SystemApiKeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.system.api_keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.system.api_keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1SystemApiKeysKey() {
  return ['v1', '/v1/system/api_keys', 'POST'] as const
}

export function usePostV1SystemApiKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.system.api_keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.system.api_keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.system.api_keys.post>[0]
      options?: Parameters<typeof client.v1.system.api_keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SystemApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.system.api_keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.system.api_keys.post>[0]
        options?: Parameters<typeof client.v1.system.api_keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.system.api_keys.post>[0]
            options?: Parameters<typeof client.v1.system.api_keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.system.api_keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SystemApiKeysApiKeyIdKey() {
  return ['v1', '/v1/system/api_keys/{api_key_id}', 'DELETE'] as const
}

export function useDeleteV1SystemApiKeysApiKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.system.api_keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.system.api_keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.system.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SystemApiKeysApiKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.system.api_keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.system.api_keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.system
          .api_keys(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ChatCompletionsKey() {
  return ['v1', '/v1/chat/completions', 'POST'] as const
}

export function usePostV1ChatCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.completions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.chat.completions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.chat.completions.post>[0]
      options?: Parameters<typeof client.v1.chat.completions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ChatCompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.chat.completions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.chat.completions.post>[0]
        options?: Parameters<typeof client.v1.chat.completions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.chat.completions.post>[0]
            options?: Parameters<typeof client.v1.chat.completions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chat.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthLoginKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.login.post>[0]
        options?: Parameters<typeof client.auth.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthLogoutKey() {
  return ['auth', '/auth/logout'] as const
}

export function useGetAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.logout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthLogoutKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.logout.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.logout.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.logout.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthLogoutKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.logout.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthRefreshKey() {
  return ['auth', '/auth/refresh', 'POST'] as const
}

export function usePostAuthRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.refresh.post>[0]
      options?: Parameters<typeof client.auth.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.refresh.post>[0]
        options?: Parameters<typeof client.auth.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.refresh.post>[0]
            options?: Parameters<typeof client.auth.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthPasswordResetEmailKey() {
  return ['auth', '/auth/password-reset-email', 'POST'] as const
}

export function usePostAuthPasswordResetEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['password-reset-email']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.auth)['password-reset-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.auth)['password-reset-email']['post']>[0]
      options?: Parameters<(typeof client.auth)['password-reset-email']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthPasswordResetEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.auth)['password-reset-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.auth)['password-reset-email']['post']>[0]
        options?: Parameters<(typeof client.auth)['password-reset-email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.auth)['password-reset-email']['post']>[0]
            options?: Parameters<(typeof client.auth)['password-reset-email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth['password-reset-email'].post(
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

export function getPostAuthPasswordResetKey() {
  return ['auth', '/auth/password-reset', 'POST'] as const
}

export function usePostAuthPasswordReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth)['password-reset']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.auth)['password-reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.auth)['password-reset']['post']>[0]
      options?: Parameters<(typeof client.auth)['password-reset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthPasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.auth)['password-reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.auth)['password-reset']['post']>[0]
        options?: Parameters<(typeof client.auth)['password-reset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.auth)['password-reset']['post']>[0]
            options?: Parameters<(typeof client.auth)['password-reset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth['password-reset'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthLdapLoginKey() {
  return ['auth', '/auth/ldap/login', 'POST'] as const
}

export function usePostAuthLdapLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.ldap.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.ldap.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.ldap.login.post>[0]
      options?: Parameters<typeof client.auth.ldap.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthLdapLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.ldap.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.ldap.login.post>[0]
        options?: Parameters<typeof client.auth.ldap.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.ldap.login.post>[0]
            options?: Parameters<typeof client.auth.ldap.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.ldap.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth2IdpNameLoginKey(
  params: Parameters<typeof client.oauth2>[0],
  options?: Parameters<ReturnType<typeof client.oauth2>['login']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/{idp_name}/login', params, keyArgs] as const
}

export function useGetOauth2IdpNameLogin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oauth2>['login']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2IdpNameLoginKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2(params).login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2IdpNameLogin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.oauth2>['login']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2IdpNameLoginKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2(params).login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth2IdpNameLoginKey() {
  return ['oauth2', '/oauth2/{idp_name}/login', 'POST'] as const
}

export function usePostOauth2IdpNameLogin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[0]
        options?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth2IdpNameLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['login']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[0]
        options?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[0]
            options?: Parameters<ReturnType<typeof client.oauth2>['login']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2(params).login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth2IdpNameTokensKey(
  params: Parameters<typeof client.oauth2>[0],
  options: Parameters<ReturnType<typeof client.oauth2>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/{idp_name}/tokens', params, keyArgs] as const
}

export function useGetOauth2IdpNameTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.oauth2>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2IdpNameTokensKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2(params).tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth2IdpNameTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth2>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.oauth2>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth2IdpNameTokensKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.oauth2>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2(params).tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAgentsServerSessionsSessionIdChatKey() {
  return ['agents', '/agents/server/sessions/{session_id}/chat', 'POST'] as const
}

export function usePostAgentsServerSessionsSessionIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agents.server.sessions>['chat']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agents.server.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agents.server.sessions>['chat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.agents.server.sessions>['chat']['post']>[0]
        options?: Parameters<ReturnType<typeof client.agents.server.sessions>['chat']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAgentsServerSessionsSessionIdChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agents.server.sessions>['chat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.agents.server.sessions>['chat']['post']>[0]
        options?: Parameters<ReturnType<typeof client.agents.server.sessions>['chat']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.agents.server.sessions>['chat']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.agents.server.sessions>['chat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.agents.server
          .sessions(params)
          .chat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AgentSessionsKey(
  options?: Parameters<typeof client.v1.agent_sessions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agent_sessions', keyArgs] as const
}

export function useGetV1AgentSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agent_sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agent_sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.agent_sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.agent_sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agent_sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agent_sessions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agent_sessions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.agent_sessions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.agent_sessions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agent_sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AgentSessionsKey() {
  return ['v1', '/v1/agent_sessions', 'POST'] as const
}

export function usePostV1AgentSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agent_sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.agent_sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.agent_sessions.post>[0]
      options?: Parameters<typeof client.v1.agent_sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.agent_sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.agent_sessions.post>[0]
        options?: Parameters<typeof client.v1.agent_sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.agent_sessions.post>[0]
            options?: Parameters<typeof client.v1.agent_sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agent_sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AgentSessionsSessionIdKey(
  params: Parameters<typeof client.v1.agent_sessions>[0],
) {
  return ['v1', '/v1/agent_sessions/{session_id}', params] as const
}

export function useGetV1AgentSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentSessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agent_sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentSessionsSessionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agent_sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AgentSessionsSessionIdKey() {
  return ['v1', '/v1/agent_sessions/{session_id}', 'PATCH'] as const
}

export function usePatchV1AgentSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AgentSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agent_sessions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AgentSessionsSessionIdMessagesKey(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agent_sessions/{session_id}/messages', params, keyArgs] as const
}

export function useGetV1AgentSessionsSessionIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentSessionsSessionIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agent_sessions(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentSessionsSessionIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentSessionsSessionIdMessagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agent_sessions(params).messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AgentSessionsSessionIdCompactKey() {
  return ['v1', '/v1/agent_sessions/{session_id}/compact', 'POST'] as const
}

export function usePostV1AgentSessionsSessionIdCompact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentSessionsSessionIdCompactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['compact']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .agent_sessions(params)
          .compact.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AgentSessionsSessionIdToolOutputsKey() {
  return ['v1', '/v1/agent_sessions/{session_id}/tool_outputs', 'POST'] as const
}

export function usePostV1AgentSessionsSessionIdToolOutputs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentSessionsSessionIdToolOutputsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.agent_sessions>['tool_outputs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .agent_sessions(params)
          .tool_outputs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AgentSessionsSessionIdToolApprovalsKey() {
  return ['v1', '/v1/agent_sessions/{session_id}/tool_approvals', 'POST'] as const
}

export function usePostV1AgentSessionsSessionIdToolApprovals<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentSessionsSessionIdToolApprovalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']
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
              ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.agent_sessions>['tool_approvals']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .agent_sessions(params)
          .tool_approvals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AgentSessionsSessionIdChatKey() {
  return ['v1', '/v1/agent_sessions/{session_id}/chat', 'POST'] as const
}

export function usePostV1AgentSessionsSessionIdChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agent_sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentSessionsSessionIdChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agent_sessions>['chat']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .agent_sessions(params)
          .chat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetArizePhoenixVersionKey() {
  return ['arize_phoenix_version', '/arize_phoenix_version'] as const
}

export function useGetArizePhoenixVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.arize_phoenix_version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.arize_phoenix_version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.arize_phoenix_version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArizePhoenixVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.arize_phoenix_version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.arize_phoenix_version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArizePhoenixVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.arize_phoenix_version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.arize_phoenix_version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.arize_phoenix_version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArizePhoenixVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.arize_phoenix_version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.arize_phoenix_version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthzKey() {
  return ['healthz', '/healthz'] as const
}

export function useGetHealthz<
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.healthz.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthzKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.healthz.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealthz<
  TError = Exclude<Awaited<ReturnType<typeof client.healthz.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.healthz.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthzKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.healthz.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.healthz.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReadyzKey() {
  return ['readyz', '/readyz'] as const
}

export function useGetReadyz<
  TError = Exclude<Awaited<ReturnType<typeof client.readyz.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.readyz.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.readyz.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReadyzKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.readyz.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.readyz.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReadyz<
  TError = Exclude<Awaited<ReturnType<typeof client.readyz.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.readyz.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.readyz.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReadyzKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.readyz.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.readyz.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
