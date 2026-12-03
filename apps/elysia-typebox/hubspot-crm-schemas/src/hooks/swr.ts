import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmObjectSchemasKey() {
  return ['crm-object-schemas'] as const
}

export function getGetCrmObjectSchemas202609SchemasKey(
  options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm-object-schemas', '/crm-object-schemas/2026-09/schemas', keyArgs] as const
}

export function useGetCrmObjectSchemas202609Schemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectSchemas202609SchemasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['crm-object-schemas']['2026-09'].schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjectSchemas202609Schemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectSchemas202609SchemasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['crm-object-schemas']['2026-09'].schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmObjectSchemas202609SchemasKey() {
  return ['crm-object-schemas', '/crm-object-schemas/2026-09/schemas', 'POST'] as const
}

export function usePostCrmObjectSchemas202609Schemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>[0]
      options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjectSchemas202609SchemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>[0]
        options?: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']['post']>[0]
            options?: Parameters<
              (typeof client)['crm-object-schemas']['2026-09']['schemas']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['crm-object-schemas']['2026-09'].schemas.post(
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

export function getPostCrmObjectSchemas202609SchemasBatchReadKey() {
  return ['crm-object-schemas', '/crm-object-schemas/2026-09/schemas/batch/read', 'POST'] as const
}

export function usePostCrmObjectSchemas202609SchemasBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjectSchemas202609SchemasBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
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
              (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client)['crm-object-schemas']['2026-09']['schemas']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['crm-object-schemas'][
          '2026-09'
        ].schemas.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmObjectSchemas202609SchemasObjectTypeKey(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}',
    params,
    keyArgs,
  ] as const
}

export function useGetCrmObjectSchemas202609SchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectSchemas202609SchemasObjectTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['crm-object-schemas']['2026-09']
          .schemas(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjectSchemas202609SchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjectSchemas202609SchemasObjectTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['crm-object-schemas']['2026-09']
          .schemas(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmObjectSchemas202609SchemasObjectTypeKey() {
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}',
    'DELETE',
  ] as const
}

export function useDeleteCrmObjectSchemas202609SchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmObjectSchemas202609SchemasObjectTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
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
              ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['crm-object-schemas']['2026-09']
          .schemas(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmObjectSchemas202609SchemasObjectTypeKey() {
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}',
    'PATCH',
  ] as const
}

export function usePatchCrmObjectSchemas202609SchemasObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmObjectSchemas202609SchemasObjectTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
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
              ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['crm-object-schemas']['2026-09']
          .schemas(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjectSchemas202609SchemasObjectTypeAssociationsKey() {
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}/associations',
    'POST',
  ] as const
}

export function usePostCrmObjectSchemas202609SchemasObjectTypeAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['crm-object-schemas']['2026-09']['schemas']
        >['associations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['crm-object-schemas']['2026-09']['schemas']
            >['associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']
          >['associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']
          >['associations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjectSchemas202609SchemasObjectTypeAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['crm-object-schemas']['2026-09']['schemas']
            >['associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']
          >['associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['crm-object-schemas']['2026-09']['schemas']
          >['associations']['post']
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
                (typeof client)['crm-object-schemas']['2026-09']['schemas']
              >['associations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['crm-object-schemas']['2026-09']['schemas']
              >['associations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['crm-object-schemas']['2026-09']
          .schemas(params)
          .associations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierKey() {
  return [
    'crm-object-schemas',
    '/crm-object-schemas/2026-09/schemas/{objectType}/associations/{associationIdentifier}',
    'DELETE',
  ] as const
}

export function useDeleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['crm-object-schemas']['2026-09']['schemas']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client)['crm-object-schemas']['2026-09']['schemas']
              >['associations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client)['crm-object-schemas']['2026-09']['schemas']
              >['associations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['crm-object-schemas']['2026-09']['schemas']>['associations']
          >['delete']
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
                ReturnType<
                  (typeof client)['crm-object-schemas']['2026-09']['schemas']
                >['associations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client)['crm-object-schemas']['2026-09']['schemas']
                >['associations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['crm-object-schemas']['2026-09']
          .schemas(params)
          .associations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
