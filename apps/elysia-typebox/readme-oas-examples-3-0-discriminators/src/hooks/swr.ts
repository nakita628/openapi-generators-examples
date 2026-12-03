import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDiscriminatorWithMappingKey() {
  return ['discriminator-with-mapping'] as const
}

export function getDiscriminatorWithNoMappingKey() {
  return ['discriminator-with-no-mapping'] as const
}

export function getEmbeddedDiscriminatorKey() {
  return ['embedded-discriminator'] as const
}

export function getImproperDiscriminatorPlacementKey() {
  return ['improper-discriminator-placement'] as const
}

export function getMappingOfSchemaNamesKey() {
  return ['mapping-of-schema-names'] as const
}

export function getMappingWithDuplicateSchemasKey() {
  return ['mapping-with-duplicate-schemas'] as const
}

export function getNestedOneOfObjectWithNestedOneOfKey() {
  return ['nested-one-of-object-with-nested-one-of'] as const
}

export function getOneofAllofTopLevelDiscKey() {
  return ['oneof-allof-top-level-disc'] as const
}

export function getPotentiallyUndefinedFormDataKey() {
  return ['potentially-undefined-formData'] as const
}

export function getRedoclyFlavoredDiscriminatorKey() {
  return ['redocly-flavored-discriminator'] as const
}

export function getPatchDiscriminatorWithMappingKey() {
  return ['discriminator-with-mapping', '/discriminator-with-mapping', 'PATCH'] as const
}

export function usePatchDiscriminatorWithMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discriminator-with-mapping']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['discriminator-with-mapping']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[0]
      options?: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDiscriminatorWithMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['discriminator-with-mapping']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[0]
        options?: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[0]
            options?: Parameters<(typeof client)['discriminator-with-mapping']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['discriminator-with-mapping'].patch(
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

export function getPatchDiscriminatorWithNoMappingKey() {
  return ['discriminator-with-no-mapping', '/discriminator-with-no-mapping', 'PATCH'] as const
}

export function usePatchDiscriminatorWithNoMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discriminator-with-no-mapping']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['discriminator-with-no-mapping']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[0]
      options?: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDiscriminatorWithNoMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['discriminator-with-no-mapping']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[0]
        options?: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[0]
            options?: Parameters<(typeof client)['discriminator-with-no-mapping']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['discriminator-with-no-mapping'].patch(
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

export function getPatchEmbeddedDiscriminatorKey() {
  return ['embedded-discriminator', '/embedded-discriminator', 'PATCH'] as const
}

export function usePatchEmbeddedDiscriminator<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['embedded-discriminator']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['embedded-discriminator']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['embedded-discriminator']['patch']>[0]
      options?: Parameters<(typeof client)['embedded-discriminator']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEmbeddedDiscriminatorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['embedded-discriminator']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['embedded-discriminator']['patch']>[0]
        options?: Parameters<(typeof client)['embedded-discriminator']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['embedded-discriminator']['patch']>[0]
            options?: Parameters<(typeof client)['embedded-discriminator']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['embedded-discriminator'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOneofAllofTopLevelDiscKey() {
  return ['oneof-allof-top-level-disc', '/oneof-allof-top-level-disc', 'PATCH'] as const
}

export function usePatchOneofAllofTopLevelDisc<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['oneof-allof-top-level-disc']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oneof-allof-top-level-disc']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[0]
      options?: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOneofAllofTopLevelDiscKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['oneof-allof-top-level-disc']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[0]
        options?: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[0]
            options?: Parameters<(typeof client)['oneof-allof-top-level-disc']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['oneof-allof-top-level-disc'].patch(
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

export function getPatchNestedOneOfObjectWithNestedOneOfKey() {
  return [
    'nested-one-of-object-with-nested-one-of',
    '/nested-one-of-object-with-nested-one-of',
    'PATCH',
  ] as const
}

export function usePatchNestedOneOfObjectWithNestedOneOf<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>[0]
      options?: Parameters<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNestedOneOfObjectWithNestedOneOfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>[0]
        options?: Parameters<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['nested-one-of-object-with-nested-one-of']['patch']>[0]
            options?: Parameters<
              (typeof client)['nested-one-of-object-with-nested-one-of']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['nested-one-of-object-with-nested-one-of'].patch(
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

export function getPatchMappingWithDuplicateSchemasKey() {
  return ['mapping-with-duplicate-schemas', '/mapping-with-duplicate-schemas', 'PATCH'] as const
}

export function usePatchMappingWithDuplicateSchemas<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['mapping-with-duplicate-schemas']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['mapping-with-duplicate-schemas']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[0]
      options?: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMappingWithDuplicateSchemasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['mapping-with-duplicate-schemas']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[0]
        options?: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[0]
            options?: Parameters<(typeof client)['mapping-with-duplicate-schemas']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['mapping-with-duplicate-schemas'].patch(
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

export function getPatchMappingOfSchemaNamesKey() {
  return ['mapping-of-schema-names', '/mapping-of-schema-names', 'PATCH'] as const
}

export function usePatchMappingOfSchemaNames<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['mapping-of-schema-names']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['mapping-of-schema-names']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[0]
      options?: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMappingOfSchemaNamesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['mapping-of-schema-names']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[0]
        options?: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[0]
            options?: Parameters<(typeof client)['mapping-of-schema-names']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['mapping-of-schema-names'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchImproperDiscriminatorPlacementKey() {
  return ['improper-discriminator-placement', '/improper-discriminator-placement', 'PATCH'] as const
}

export function usePatchImproperDiscriminatorPlacement<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['improper-discriminator-placement']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['improper-discriminator-placement']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[0]
      options?: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchImproperDiscriminatorPlacementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['improper-discriminator-placement']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[0]
        options?: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[0]
            options?: Parameters<(typeof client)['improper-discriminator-placement']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['improper-discriminator-placement'].patch(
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

export function getPatchRedoclyFlavoredDiscriminatorKey() {
  return ['redocly-flavored-discriminator', '/redocly-flavored-discriminator', 'PATCH'] as const
}

export function usePatchRedoclyFlavoredDiscriminator<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['redocly-flavored-discriminator']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['redocly-flavored-discriminator']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[0]
      options?: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRedoclyFlavoredDiscriminatorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['redocly-flavored-discriminator']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[0]
        options?: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[0]
            options?: Parameters<(typeof client)['redocly-flavored-discriminator']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['redocly-flavored-discriminator'].patch(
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

export function getPostPotentiallyUndefinedFormDataKey() {
  return ['potentially-undefined-formData', '/potentially-undefined-formData', 'POST'] as const
}

export function usePostPotentiallyUndefinedFormData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['potentially-undefined-formData']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['potentially-undefined-formData']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['potentially-undefined-formData']['post']>[0]
      options?: Parameters<(typeof client)['potentially-undefined-formData']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPotentiallyUndefinedFormDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['potentially-undefined-formData']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['potentially-undefined-formData']['post']>[0]
        options?: Parameters<(typeof client)['potentially-undefined-formData']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['potentially-undefined-formData']['post']>[0]
            options?: Parameters<(typeof client)['potentially-undefined-formData']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['potentially-undefined-formData'].post(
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
